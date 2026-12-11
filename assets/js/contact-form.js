(function () {
  "use strict";

  var form = document.querySelector(".contact-form");
  if (!form) {
    return;
  }

  var button = form.querySelector('button[type="submit"]');
  var success = form.querySelector("[data-contact-success]");
  var error = form.querySelector("[data-contact-error]");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    success.textContent = "";
    error.textContent = "";

    if (!form.reportValidity()) {
      return;
    }

    button.disabled = true;

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (response) {
      if (!response.ok) {
        throw new Error("The contact service returned an error.");
      }

      success.textContent = "Message sent.";
      form.reset();
      button.disabled = false;
    }).catch(function (requestError) {
      if (requestError instanceof TypeError) {
        HTMLFormElement.prototype.submit.call(form);
        return;
      }

      error.textContent = "Could not send message. Please try again.";
      button.disabled = false;
    });
  });
})();
