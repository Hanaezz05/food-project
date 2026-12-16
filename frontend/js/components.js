(function () {
  // Inner pages live inside /pages/, so links need "../" to reach the main folder
  var inPages = window.location.pathname.indexOf("/pages/") !== -1;
  var root = inPages ? "../" : "";
  var pages = inPages ? "" : "pages/";

  // Counts the items in the cart (saved in the browser by Member 5's cart.js)
  function cartCount() {
    try {
      var cart = JSON.parse(localStorage.getItem("foodCart")) || [];
      return cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    } catch (e) { return 0; }
  }

  var headerHTML =
    '<header class="site-header">' +
      '<a class="site-logo" href="' + root + 'index.html">LOQMA</a>' +
      '<nav class="site-nav">' +
        '<a href="' + root + 'index.html">Home</a>' +
        '<a href="' + pages + 'listing.html">Menu</a>' +
        '<a href="' + pages + 'about.html">About</a>' +
        '<a href="' + pages + 'admin.html">Admin</a>' +
        '<span id="account-nav"></span>' +
        '<a href="' + pages + 'cart.html">Cart (<span id="cart-count">' + cartCount() + '</span>)</a>' +
      '</nav>' +
      '<button class="site-theme-btn" onclick="toggleTheme()">Light / Dark</button>' +
    '</header>';

  var footerHTML =
    '<footer class="site-footer">' +
      '<p>&copy; 2026 Loqma. All rights reserved.</p>' +
    '</footer>';

  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.innerHTML = headerHTML;
  if (f) f.innerHTML = footerHTML;

  // Login link, or "Hi, name" + Logout button
  var account = document.getElementById("account-nav");
  if (account) {
    var u = window.foodSession ? window.foodSession.user() : null;
    if (u) {
      account.append(document.createTextNode("Hi, " + u.name + " "));
      var b = document.createElement("button");
      b.type = "button";
      b.className = "site-theme-btn";
      b.textContent = "Logout";
      b.addEventListener("click", window.foodSession.logout);
      account.append(b);
    } else {
      var a = document.createElement("a");
      a.href = pages + "login.html";
      a.textContent = "Login";
      account.append(a);
    }
  }

  // Other members call this after the cart changes
  window.updateCartCount = function () {
    var el = document.getElementById("cart-count");
    if (el) el.textContent = cartCount();
  };
})();