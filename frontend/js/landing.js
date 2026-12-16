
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

    if (t.indexOf("contact") !== -1)
      navLinks[i].setAttribute("href", "#contact");

    if (t.indexOf("location") !== -1)
      navLinks[i].setAttribute("href", "#location");
  }

  var faqItems = document.querySelectorAll(".lower-faq-item");

  for (var f = 0; f < faqItems.length; f++) {
    faqItems[f].querySelector(".lower-faq-q")
      .addEventListener("click", function () {
        var item = this.parentNode;
        var wasOpen = item.classList.contains("lower-open");

        for (var k = 0; k < faqItems.length; k++) {
          faqItems[k].classList.remove("lower-open");
        }

        if (!wasOpen) item.classList.add("lower-open");
      });
  }

  // Dynamic testimonials - Member 6
  var dotsContainer = document.querySelector(".lower-dots");
  var status = document.getElementById("testimonial-status");
  var prev = document.querySelector(".lower-prev");
  var next = document.querySelector(".lower-next");

  var cards = [];
  var page = 0;
  var pages = 0;

  prev.disabled = next.disabled = true;

  // Display two reviews per page
  function showPage() {
    cards.forEach(function (card, i) {
      card.style.display =
        Math.floor(i / 2) === page ? "block" : "none";

      card.style.left =
        (i % 2 === 0 ? 80 : 658) + "px";
    });

    Array.from(dotsContainer.children)
      .forEach(function (dot, i) {
        dot.classList.toggle("lower-on", i === page);
      });
  }

  // Create a testimonial card
  function makeCard(review) {
    var card = document.createElement("div");
    card.className = "lower-test-card";

    card.innerHTML =
      '<img class="lower-avatar lower-avatar-img" width="74" height="74" alt="">' +
      '<h4></h4>' +
      '<span class="lower-test-meta"><b>Food Lover</b></span>' +
      '<span class="lower-stars"></span>' +
      '<span class="lower-test-time"></span>' +
      '<p></p>' +
      '<span class="lower-google">G</span>';

    var avatar = card.querySelector("img");

    avatar.alt = review.customerName;

    avatar.onerror = function () {
      avatar.onerror = null;
      avatar.src = avatarUrl({});
    };

    avatar.src = avatarUrl(review);

    card.querySelector("h4").textContent =
      review.customerName;

    var rating = Math.max(
      0,
      Math.min(5, Math.round(Number(review.rating) || 0))
    );

    card.querySelector(".lower-stars").textContent =
      "★".repeat(rating) + "☆".repeat(5 - rating);

    card.querySelector(".lower-test-time").textContent =
      timeAgo(review.createdAt);

    card.querySelector("p").textContent =
      review.comment;

    return card;
  }

  // Previous page
  prev.addEventListener("click", function () {
    if (pages) {
      page = (page - 1 + pages) % pages;
      showPage();
    }
  });

  // Next page
  next.addEventListener("click", function () {
    if (pages) {
      page = (page + 1) % pages;
      showPage();
    }
  });

  // Retrieve reviews from MongoDB through the API
  async function loadTestimonials() {
    try {
      var reviews = await getReviews(undefined, 8);

      if (!reviews.length) {
        status.textContent = "No reviews yet.";
        return;
      }

      cards = reviews.map(makeCard);

      cards.forEach(function (card) {
        dotsContainer.parentNode.insertBefore(
          card,
          dotsContainer
        );
      });

      status.hidden = true;
      status.style.display = "none";

      pages = Math.ceil(cards.length / 2);

      // Generate carousel dots dynamically
      for (let i = 0; i < pages; i++) {
        var dot = document.createElement("span");

        dot.addEventListener("click", function () {
          page = i;
          showPage();
        });

        dotsContainer.appendChild(dot);
      }

      prev.disabled = next.disabled = pages <= 1;

      showPage();

    } catch (error) {
      status.textContent = error.message;
    }
  }

  loadTestimonials();
})();
