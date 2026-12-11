(function () {
  var saved = "light";
  try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
  document.documentElement.setAttribute("data-theme", saved);

  window.toggleTheme = function () {
    var now = document.documentElement.getAttribute("data-theme");
    var next = (now === "dark") ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  };
})();