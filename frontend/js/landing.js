(function () {
  var ABOUT_URL = "pages/about.html";

  var links = document.querySelectorAll(".hero-nav a");
  for (var i = 0; i < links.length; i++) {
    var text = links[i].textContent.trim().toLowerCase();
    if (text.indexOf("about") !== -1) {
      links[i].setAttribute("href", ABOUT_URL);
    }
  }
})();


(function () {
  var navLinks = document.querySelectorAll(".hero-nav a");
  for (var i = 0; i < navLinks.length; i++) {
    var t = navLinks[i].textContent.trim().toLowerCase();
    if (t.indexOf("contact") !== -1) navLinks[i].setAttribute("href", "#contact");
    if (t.indexOf("location") !== -1) navLinks[i].setAttribute("href", "#location");
  }

  var faqItems = document.querySelectorAll(".lower-faq-item");
  for (var f = 0; f < faqItems.length; f++) {
    faqItems[f].querySelector(".lower-faq-q").addEventListener("click", function () {
      var item = this.parentNode;
      var wasOpen = item.classList.contains("lower-open");
      for (var k = 0; k < faqItems.length; k++) faqItems[k].classList.remove("lower-open");
      if (!wasOpen) item.classList.add("lower-open");
    });
  }

  var cards = document.querySelectorAll(".lower-test-card");
  var dots = document.querySelectorAll(".lower-dots span");
  var page = 0;
  var pages = Math.ceil(cards.length / 2);

  function showPage() {
    for (var c = 0; c < cards.length; c++) {
      var onPage = Math.floor(c / 2) === page;
      cards[c].style.display = onPage ? "block" : "none";
      cards[c].style.left = (c % 2 === 0 ? 80 : 658) + "px";
    }
    for (var d = 0; d < dots.length; d++) dots[d].classList.toggle("lower-on", d === page);
  }

  var prev = document.querySelector(".lower-prev");
  var next = document.querySelector(".lower-next");
  if (prev && next) {
    prev.addEventListener("click", function () { page = (page - 1 + pages) % pages; showPage(); });
    next.addEventListener("click", function () { page = (page + 1) % pages; showPage(); });
    showPage();
  }
})();
