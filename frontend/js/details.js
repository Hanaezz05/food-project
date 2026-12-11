// Details page logic.
(function () {
  // PART 1: read the id from the URL and find the dish 
  var params = new URLSearchParams(window.location.search);
  var rawId = params.get("id");
  var id = Number(rawId);

  var errorBox = document.getElementById("details-error");
  var contentBox = document.getElementById("details-content");

  // Find the dish. A missing, empty or non-numeric id gives NaN, which matches nothing.
  var item = null;
  if (rawId !== null && rawId.trim() !== "" && !isNaN(id)) {
    item = items.find(function (dish) { return dish.id === id; }) || null;
  }

  if (!item) {
    errorBox.hidden = false;
    contentBox.hidden = true;
    document.title = "Dish not found | Loqma";
    return;
  }

  errorBox.hidden = true;
  contentBox.hidden = false;
  document.title = item.name + " | Loqma ";

   // PART 2: fill in the page 
  var MAX_QTY = 20;

  function money(value) { return value + " EGP"; }

  // Basic info
  document.getElementById("details-name").textContent = item.name;
  document.getElementById("details-category").textContent = item.category;
  document.getElementById("details-rating").textContent = "★ " + item.rating.toFixed(1) + " / 5";
  document.getElementById("details-price").textContent = money(item.price);
  document.getElementById("details-short").textContent = item.shortDesc;

  // Gallery: the data has one image per dish, so the thumbnails reuse it
  // and the CSS shows a different part of it for each thumbnail.
  var mainImg = document.getElementById("details-main-img");
  var thumbs = document.getElementById("details-thumbs");
  mainImg.src = item.image;
  mainImg.alt = item.name;

  var views = ["view-full", "view-left", "view-right"];
  views.forEach(function (view, index) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "details-thumb" + (index === 0 ? " active" : "");
    btn.setAttribute("aria-label", "Show view " + (index + 1) + " of " + item.name);
    var img = document.createElement("img");
    img.src = item.image;
    img.alt = "";
    img.className = "details-thumb-img " + view;
    btn.appendChild(img);
    btn.addEventListener("click", function () {
      mainImg.className = "details-main-img " + view;
      thumbs.querySelectorAll(".details-thumb").forEach(function (t) {
        t.classList.remove("active");
      });
      btn.classList.add("active");
    });
    thumbs.appendChild(btn);
  });

  // Tabs
  document.getElementById("tab-description").textContent = item.longDesc;
  document.getElementById("tab-info").innerHTML =
    "<ul class='details-info-list'>" +
      "<li><strong>Category:</strong> " + item.category + "</li>" +
      "<li><strong>Rating:</strong> " + item.rating.toFixed(1) + " out of 5</li>" +
      "<li><strong>Price:</strong> " + money(item.price) + "</li>" +
      "<li><strong>Preparation:</strong> Made fresh to order</li>" +
    "</ul>";
  document.getElementById("tab-reviews").innerHTML =
    "<p class='details-review'><strong>Sara M.</strong> ★★★★★<br>Tasted amazing and arrived hot. Will order again!</p>" +
    "<p class='details-review'><strong>Omar K.</strong> ★★★★☆<br>Great portion for the price.</p>" +
    "<p class='details-review'><strong>Nour A.</strong> ★★★★★<br>Fresh ingredients and fast delivery.</p>";

  document.querySelectorAll(".details-tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".details-tab-btn").forEach(function (b) { b.classList.remove("active"); });
      document.querySelectorAll(".details-tab-panel").forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });

  // Quantity selector + Add to cart
  var qtyInput = document.getElementById("details-qty-input");
  var status = document.getElementById("details-status");

  function readQty() {
    var q = parseInt(qtyInput.value, 10);
    if (isNaN(q) || q < 1) q = 1;
    if (q > MAX_QTY) q = MAX_QTY;
    qtyInput.value = q;
    return q;
  }

  document.getElementById("details-minus").addEventListener("click", function () {
    qtyInput.value = readQty() - 1;
    readQty();
  });
  document.getElementById("details-plus").addEventListener("click", function () {
    qtyInput.value = readQty() + 1;
    readQty();
  });
  qtyInput.addEventListener("change", readQty);

  document.getElementById("details-add").addEventListener("click", function () {
    var qty = readQty();
    addToCart(item.id, qty);
    status.textContent = "Added " + qty + " x " + item.name + " to your cart.";
  });

    // PART 3: related items 
  var relatedGrid = document.getElementById("details-related-grid");

  // Same category first, then fill up with other dishes. Never show the current dish.
  var related = items.filter(function (d) { return d.category === item.category && d.id !== item.id; });
  if (related.length < 4) {
    var others = items.filter(function (d) { return d.category !== item.category; });
    related = related.concat(others);
  }
  related = related.slice(0, 4);

  related.forEach(function (d) {
    var card = document.createElement("a");
    card.className = "details-related-card";
    card.href = "details.html?id=" + d.id;

    var img = document.createElement("img");
    img.src = d.image;
    img.alt = d.name;
    img.className = "details-related-img";

    var name = document.createElement("h3");
    name.textContent = d.name;

    var price = document.createElement("p");
    price.textContent = money(d.price) + " · ★ " + d.rating.toFixed(1);

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);
    relatedGrid.appendChild(card);
  });
})();