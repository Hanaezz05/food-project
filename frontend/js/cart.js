// Shared cart logic
// Each entry looks like { id: "66f1a2b3c4d5e6f7a8b9c0d1", qty: 2 } (the MongoDB _id string)
(function () {
  var KEY = "foodCart";

  // A MongoDB _id is exactly 24 hexadecimal characters
  function isValidId(id) {
    return typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);
  }

  // Turn whatever we receive (string or number) into a trimmed string
  function toId(id) {
    return String(id).trim();
  }

  function getCart() {
    var cart;
    try {
      cart = JSON.parse(localStorage.getItem(KEY));
    } catch (e) {
      return [];
    }
    if (!Array.isArray(cart)) return [];
    // Silently drop old Phase 1 entries (numeric ids) and broken entries
    var clean = cart.filter(function (entry) {
      return entry && isValidId(entry.id) && Number(entry.qty) >= 1;
    });
    if (clean.length !== cart.length) {
      localStorage.setItem(KEY, JSON.stringify(clean));
    }
    return clean;
  }

  function saveCart(cart) {
    localStorage.setItem(KEY, JSON.stringify(cart));
    // updateCartCount() is defined in components.js
    if (typeof window.updateCartCount === "function") window.updateCartCount();
  }

  // Shared feedback for successful additions from any page.
  var toastTimer;
  function showCartToast() {
    var toast = document.getElementById("cart-add-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "cart-add-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.style.cssText = "position:fixed;bottom:20px;right:20px;max-width:calc(100vw - 40px);box-sizing:border-box;z-index:10000;padding:14px 20px;border-radius:12px;background:var(--color-bg,#fff);color:var(--color-text,#23262d);border:1px solid #22a06b;border-left:5px solid #22a06b;box-shadow:0 6px 24px rgba(0,0,0,.2);font:600 15px/1.4 Manrope,Arial,sans-serif;pointer-events:none;opacity:0;transition:opacity .2s ease";
      document.body.appendChild(toast);
    }
    clearTimeout(toastTimer);
    toast.textContent = "✓ Added to cart successfully!";
    toast.style.opacity = "1";
    toastTimer = setTimeout(function () {
      toast.style.opacity = "0";
      toast.textContent = "";
    }, 3000);
  }

  function addToCart(id, qty) {
    id = toId(id);
    if (!isValidId(id)) return; // never store an invalid id
    qty = Number(qty) || 1;
    if (qty < 1) qty = 1;
    var cart = getCart();
    var found = cart.find(function (entry) { return entry.id === id; });
    if (found) found.qty += qty;
    else cart.push({ id: id, qty: qty });
    saveCart(cart);
    showCartToast();
  }

  function removeFromCart(id) {
    id = toId(id);
    saveCart(getCart().filter(function (entry) { return entry.id !== id; }));
  }

  function updateQuantity(id, qty) {
    id = toId(id);
    qty = Number(qty);
    if (!qty || qty < 1) { removeFromCart(id); return; }
    var cart = getCart();
    var found = cart.find(function (entry) { return entry.id === id; });
    if (found) found.qty = qty;
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce(function (sum, entry) { return sum + entry.qty; }, 0);
  }

  window.getCart = getCart;
  window.addToCart = addToCart;
  window.removeFromCart = removeFromCart;
  window.updateQuantity = updateQuantity;
  window.clearCart = clearCart;
  window.getCartCount = getCartCount;
})();