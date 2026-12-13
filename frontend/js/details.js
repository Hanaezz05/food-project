// Details page logic (Phase 2: every piece of data comes from the API through api.js).
// Needs these globals from other files:
//   api.js  -> getItemById, getItems, getReviews, itemImageUrl, timeAgo
//   cart.js -> addToCart
(function () {
  var MAX_QTY = 20;

  var rawId = new URLSearchParams(window.location.search).get("id");
  var itemId = null; // set when the dish has loaded; loadReviews() uses it

  var loadingBox = document.getElementById("details-loading");
  var errorBox = document.getElementById("details-error");
  var errorTitle = document.getElementById("details-error-title");
  var errorText = document.getElementById("details-error-text");
  var contentBox = document.getElementById("details-content");

  function money(value) { return value + " EGP"; }

  function ratingNumber(value) { return Number(value) || 0; }

  // "★★★★☆" for a rating from 1 to 5
  function stars(rating) {
    var n = Math.max(0, Math.min(5, Math.round(ratingNumber(rating))));
    return "★".repeat(n) + "☆".repeat(5 - n);
  }

  // PART 1: errors (missing id, 400, 404, server down)
  var NOT_FOUND_MESSAGES = ["Invalid item id", "Item not found"];

  function showError(message) {
    loadingBox.hidden = true;
    contentBox.hidden = true;
    errorBox.hidden = false;
    if (NOT_FOUND_MESSAGES.indexOf(message) !== -1) {
      errorTitle.textContent = "Dish not found";
      errorText.textContent = "We couldn't find that dish. It may have been removed.";
      document.title = "Dish not found | Loqma";
    } else {
      // Server down, unexpected 500, etc.: show the real message
      errorTitle.textContent = "Something went wrong";
      errorText.textContent = message;
      document.title = "Error | Loqma";
    }
  }

  // PART 2: fill in the page
  function addInfoRow(list, label, value) {
    var li = document.createElement("li");
    var strong = document.createElement("strong");
    strong.textContent = label + ":";
    li.appendChild(strong);
    li.appendChild(document.createTextNode(" " + value));
    list.appendChild(li);
  }

  function renderItem(item) {
    document.title = item.name + " | Loqma";

    // Basic info (textContent only: the admin can type anything in these fields)
    document.getElementById("details-name").textContent = item.name;
    document.getElementById("details-category").textContent = item.category;
    document.getElementById("details-rating").textContent = "★ " + ratingNumber(item.rating).toFixed(1) + " / 5";
    document.getElementById("details-price").textContent = money(item.price);
    document.getElementById("details-short").textContent = item.shortDesc;

    // Gallery: one image per dish, the thumbnails reuse it and the CSS crops it differently
    var imageUrl = itemImageUrl(item);
    var mainImg = document.getElementById("details-main-img");
    var thumbs = document.getElementById("details-thumbs");
    mainImg.src = imageUrl;
    mainImg.alt = item.name;

    var views = ["view-full", "view-left", "view-right"];
    views.forEach(function (view, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "details-thumb" + (index === 0 ? " active" : "");
      btn.setAttribute("aria-label", "Show view " + (index + 1) + " of " + item.name);
      var img = document.createElement("img");
      img.src = imageUrl;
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

    // Tabs: description and info
    document.getElementById("tab-description").textContent = item.longDesc || item.shortDesc;

    var infoList = document.createElement("ul");
    infoList.className = "details-info-list";
    addInfoRow(infoList, "Category", item.category);
    addInfoRow(infoList, "Rating", ratingNumber(item.rating).toFixed(1) + " out of 5");
    addInfoRow(infoList, "Price", money(item.price));
    addInfoRow(infoList, "Preparation", "Made fresh to order");
    document.getElementById("tab-info").appendChild(infoList);

    // Quantity selector + Add to cart
    var qtyInput = document.getElementById("details-qty-input");
    var status = document.getElementById("details-status");
    var addBtn = document.getElementById("details-add");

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

    if (item.isAvailable === false) {
      addBtn.disabled = true;
      status.textContent = "This dish is currently unavailable.";
    } else {
      addBtn.addEventListener("click", function () {
        var qty = readQty();
        addToCart(item._id, qty); // the cart stores the MongoDB _id string
        status.textContent = "Added " + qty + " x " + item.name + " to your cart.";
      });
    }
  }

  function initTabs() {
    document.querySelectorAll(".details-tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".details-tab-btn").forEach(function (b) { b.classList.remove("active"); });
        document.querySelectorAll(".details-tab-panel").forEach(function (p) { p.classList.remove("active"); });
        btn.classList.add("active");
        document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
      });
    });
  }

  // PART 3: related items
  async function loadRelated(item) {
    var section = document.getElementById("details-related");
    var grid = document.getElementById("details-related-grid");
    try {
      // Same category first, then fill up with other dishes. Never show the current dish.
      var sameCategory = await getItems({ category: item.category });
      var related = sameCategory.filter(function (d) { return d._id !== item._id; });
      if (related.length < 4) {
        var everything = await getItems();
        related = related.concat(everything.filter(function (d) { return d.category !== item.category; }));
      }
      related = related.slice(0, 4);

      if (related.length === 0) {
        section.hidden = true;
        return;
      }

      grid.textContent = "";
      related.forEach(function (d) {
        var card = document.createElement("a");
        card.className = "details-related-card";
        card.href = "details.html?id=" + encodeURIComponent(d._id);

        var img = document.createElement("img");
        img.src = itemImageUrl(d);
        img.alt = d.name;
        img.className = "details-related-img";

        var name = document.createElement("h3");
        name.textContent = d.name;

        var price = document.createElement("p");
        price.textContent = money(d.price) + " · ★ " + ratingNumber(d.rating).toFixed(1);

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(price);
        grid.appendChild(card);
      });
    } catch (err) {
      // The main dish is already on screen, so just hide this optional section.
      console.error("Could not load related dishes:", err.message);
      section.hidden = true;
    }
  }

  // PART 4: reviews of this dish.
  // This is a global function on purpose: Member 3's review form calls loadReviews()
  // after a new review is saved, so the list refreshes without reloading the page.
  function buildReview(review) {
    var p = document.createElement("p");
    p.className = "details-review";

    var name = document.createElement("strong");
    name.textContent = review.customerName;
    p.appendChild(name);

    p.appendChild(document.createTextNode(" " + stars(review.rating)));

    var time = document.createElement("span");
    time.className = "details-review-time";
    time.textContent = " · " + timeAgo(review.createdAt);
    p.appendChild(time);

    p.appendChild(document.createElement("br"));
    p.appendChild(document.createTextNode(review.comment));
    return p;
  }

  window.loadReviews = async function () {
    var list = document.getElementById("reviews-list");
    if (!list || !itemId) return;
    try {
      var reviews = await getReviews(itemId);
      list.textContent = "";
      if (reviews.length === 0) {
        var empty = document.createElement("p");
        empty.className = "details-review-empty";
        empty.textContent = "No reviews yet. Be the first to review this dish!";
        list.appendChild(empty);
        return;
      }
      reviews.forEach(function (review) { list.appendChild(buildReview(review)); });
    } catch (err) {
      list.textContent = "";
      var failed = document.createElement("p");
      failed.className = "details-review-empty";
      failed.textContent = "Could not load reviews: " + err.message;
      list.appendChild(failed);
    }
  };

  // START
  async function init() {
    var cleanId = rawId === null ? "" : rawId.trim();
    if (cleanId === "") {
      showError("Invalid item id");
      return;
    }

    var item;
    try {
      item = await getItemById(cleanId);
    } catch (err) {
      showError(err.message);
      return;
    }

    itemId = item._id;
    renderItem(item);
    loadingBox.hidden = true;
    contentBox.hidden = false;

    // These two do not block each other and cannot hide the dish if they fail.
    loadRelated(item);
    document.getElementById("reviews-list").textContent = "Loading reviews...";
    window.loadReviews();
  }

  initTabs();
  init();
})();
