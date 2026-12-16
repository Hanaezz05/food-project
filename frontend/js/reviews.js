// Review form on the details page (Member 3).
// Builds the form inside M2's <div id="review-form-container"> and sends it with
// createReview() from api.js. After a successful save it calls M2's loadReviews().
(function () {
  var container = document.getElementById("review-form-container");
  if (!container) return;

  // The dish being reviewed comes from the page address: details.html?id=<_id>
  var foodItemId = (new URLSearchParams(window.location.search).get("id") || "").trim();

  // Small style helpers: only theme variables, so light and dark both work
  var FIELD_STYLE = "display:flex;flex-direction:column;gap:6px;margin-bottom:14px;";
  var INPUT_STYLE =
    "width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;" +
    "border:1px solid var(--color-line);background:var(--color-bg);color:var(--color-text);font:inherit;";

  // Creates a label + input (or textarea / select) and returns the input element
  function addField(form, labelText, id, tagName, type) {
    var wrap = document.createElement("div");
    wrap.style.cssText = FIELD_STYLE;

    var label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;

    var input = document.createElement(tagName);
    input.id = id;
    input.name = id;
    input.required = true;
    input.style.cssText = INPUT_STYLE;
    if (type) input.type = type;

    wrap.appendChild(label);
    wrap.appendChild(input);
    form.appendChild(wrap);
    return input;
  }

  // ---- Build the form ----
  var title = document.createElement("h3");
  title.textContent = "Write a review";
  title.style.cssText = "margin:24px 0 14px;color:var(--color-heading);";

  var form = document.createElement("form");
  form.id = "review-form";
  form.noValidate = true; // we show our own messages instead of the browser popups

  var nameInput = addField(form, "Name", "review-name", "input", "text");
  nameInput.autocomplete = "name";

  var emailInput = addField(form, "Email", "review-email", "input", "email");
  emailInput.autocomplete = "email";

  var ratingSelect = addField(form, "Rating", "review-rating", "select");
  var placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Choose a rating";
  ratingSelect.appendChild(placeholder);
  for (var r = 5; r >= 1; r--) {
    var option = document.createElement("option");
    option.value = String(r);
    option.textContent = r + " ★";
    ratingSelect.appendChild(option);
  }

  var commentInput = addField(form, "Comment", "review-comment", "textarea");
  commentInput.rows = 4;
  commentInput.maxLength = 500; // same limit as the Review model

  var submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.className = "details-btn"; // the existing button style of the details page
  submitBtn.textContent = "Submit review";

  var message = document.createElement("p");
  message.id = "review-message";
  message.className = "details-status";
  message.setAttribute("role", "status");

  form.appendChild(submitBtn);
  form.appendChild(message);
  container.appendChild(title);
  container.appendChild(form);
function showMessage(text, isError) {
  message.textContent = text;

  message.style.cssText =
    "display:block;visibility:visible;opacity:1;" +
    "margin-top:15px;padding:12px 16px;" +
    "border-radius:10px;font-weight:600;";

  message.style.backgroundColor =
    isError ? "#FDE8E7" : "#E8F5E9";

  message.style.color =
    isError ? "#B42318" : "#166534";

  message.style.border =
    isError ? "1px solid #F5B7B1" : "1px solid #A5D6A7";
}

  // ---- Send the form ----
  form.addEventListener("submit", async function (event) {
    event.preventDefault(); // stop the page from reloading

    var data = {
      customerName: nameInput.value.trim(),
      email: emailInput.value.trim(),
      rating: Number(ratingSelect.value), // the API wants a number, not "5"
      comment: commentInput.value.trim(),
      foodItem: foodItemId,
    };

    // Basic check before bothering the server. The server still checks everything.
    if (!data.customerName || !data.email || !ratingSelect.value || !data.comment) {
      showMessage("Please fill in all fields.", true);
      return;
    }

    submitBtn.disabled = true;
    showMessage("Sending...", false);

    try {
      await createReview(data); // from api.js; throws with the server's error text
      showMessage("✓ Review submitted successfully! Thank you for your feedback.", false);
      form.reset();
      if (typeof window.loadReviews === "function") {
        window.loadReviews(); // M2's function: refresh the list without reloading
      }
    } catch (err) {
      showMessage(err.message, true);
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
