(function () {
  var rows = document.getElementById("admin-rows");
  var status = document.getElementById("admin-status");
  var form = document.getElementById("admin-form");
  var message = document.getElementById("admin-message");
  var editingId = null; // null = add mode. Step 5 uses it for edit mode.
  var currentItems = []; // the dishes shown in the table

  // STEP 3: load and show the list 
  async function loadList() {
    status.textContent = "Loading dishes...";
    rows.replaceChildren();
    try {
      var list = await getItems();
      currentItems = list;
      if (list.length === 0) {
        status.textContent = "No dishes yet. Add the first one above.";
        return;
      }
      status.textContent = list.length + " dishes";
      list.forEach(function (item) {
        rows.appendChild(buildRow(item));
      });
    } catch (err) {
      status.textContent = err.message;
    }
  }

  // Builds one table row. textContent only, never innerHTML.
  function buildRow(item) {
    var tr = document.createElement("tr");

    [item.name, item.category, item.price + " EGP", item.rating, item.isAvailable ? "Yes" : "No"]
      .forEach(function (value) {
        var td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });

    var actions = document.createElement("td");
    actions.className = "admin-actions";

    var editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "admin-small";
    editBtn.textContent = "Edit";
    editBtn.dataset.action = "edit";
    editBtn.dataset.id = item._id;

    var deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "admin-small";
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = item._id;

    actions.append(editBtn, deleteBtn);
    tr.appendChild(actions);
    return tr;
  }

    // STEP 4: add (and later edit) 
  function showMessage(text, isError) {
    message.textContent = text;
    message.className = isError ? "admin-error" : "admin-success";
  }

  // Reads the form and converts the values to the right types
  function readForm() {
    var data = {
      name: document.getElementById("admin-name").value.trim(),
      category: document.getElementById("admin-category").value,
      price: document.getElementById("admin-price").value === "" ? undefined : Number(document.getElementById("admin-price").value),
      shortDesc: document.getElementById("admin-short").value.trim(),
      longDesc: document.getElementById("admin-long").value.trim(),
      rating: document.getElementById("admin-rating").value === "" ? undefined : Number(document.getElementById("admin-rating").value),
      isAvailable: document.getElementById("admin-available").checked
    };
    var image = document.getElementById("admin-image").value.trim();
    if (image) data.image = image; // empty = the server uses the default picture
    return data;
  }

  function resetForm() {
    form.reset();
    editingId = null;
    document.getElementById("admin-form-title").textContent = "Add a dish";
    document.getElementById("admin-save").textContent = "Save";
    document.getElementById("admin-cancel").hidden = true;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault(); // stop the page from reloading
    message.textContent = "";
    try {
      var data = readForm();
      if (editingId) {
        await updateItem(editingId, data);
        showMessage("Dish updated.", false);
      } else {
        await createItem(data);
        showMessage("Dish added.", false);
      }
      resetForm();
      loadList();
    } catch (err) {
      showMessage(err.message, true); // the server's own error text
    }
  });

    // ===== STEP 5: edit =====
  function startEdit(item) {
    editingId = item._id;
    document.getElementById("admin-name").value = item.name;
    document.getElementById("admin-category").value = item.category;
    document.getElementById("admin-price").value = item.price;
    document.getElementById("admin-short").value = item.shortDesc;
    document.getElementById("admin-long").value = item.longDesc || "";
    document.getElementById("admin-image").value = item.image || "";
    document.getElementById("admin-rating").value = item.rating;
    document.getElementById("admin-available").checked = item.isAvailable;
    document.getElementById("admin-form-title").textContent = "Edit dish";
    document.getElementById("admin-save").textContent = "Update";
    document.getElementById("admin-cancel").hidden = false;
    message.textContent = "";
    form.scrollIntoView({ behavior: "smooth" });
  }

  document.getElementById("admin-cancel").addEventListener("click", function () {
    resetForm();
    message.textContent = "";
  });

  // One click listener for all Edit buttons in the table
  rows.addEventListener("click", function (event) {
    var btn = event.target.closest("button");
    if (!btn || btn.dataset.action !== "edit") return;
    var item = currentItems.find(function (d) { return d._id === btn.dataset.id; });
    if (item) startEdit(item);
  });

    // ===== STEP 6: delete =====
  rows.addEventListener("click", async function (event) {
    var btn = event.target.closest("button");
    if (!btn || btn.dataset.action !== "delete") return;

    var item = currentItems.find(function (d) { return d._id === btn.dataset.id; });
    var name = item ? item.name : "this dish";
    if (!confirm('Delete "' + name + '"? This cannot be undone.')) return;

    try {
      await deleteItem(btn.dataset.id);
      showMessage("Dish deleted.", false);
      if (editingId === btn.dataset.id) resetForm(); // the dish being edited is gone
      loadList();
    } catch (err) {
      showMessage(err.message, true); // for example "Item not found" (404)
      if (editingId && err.message === "Item not found") {
        resetForm(); // the dish is gone, so leave edit mode
        showMessage(err.message, true);
        loadList();
      }
      loadList(); // refresh, since the list may be out of date
    }
  });
  loadList();
})();
