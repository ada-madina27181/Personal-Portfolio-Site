(function () {
  "use strict";

  var storageKey = "madina-portfolio-theme";
  var root = document.documentElement;
  var storageAvailable = true;
  var initialTheme = "light";

  try {
    var savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      initialTheme = savedTheme;
    }
  } catch (error) {
    storageAvailable = false;
  }

  root.setAttribute("data-theme", initialTheme);

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector("[data-theme-toggle]");
    var status = document.querySelector("[data-theme-status]");

    function updateToggle() {
      var isDark = root.getAttribute("data-theme") === "dark";
      if (toggle) {
        toggle.setAttribute("aria-pressed", String(isDark));
        toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");

        var label = toggle.querySelector("[data-theme-label]");
        if (label) {
          label.textContent = isDark ? "Light mode" : "Dark mode";
        }
      }
    }

    function showStorageStatus() {
      if (status) {
        status.textContent = "Theme changes will not be remembered in this browser.";
      }
    }

    updateToggle();
    if (!storageAvailable) {
      showStorageStatus();
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", nextTheme);
        updateToggle();

        try {
          window.localStorage.setItem(storageKey, nextTheme);
        } catch (error) {
          storageAvailable = false;
          showStorageStatus();
        }
      });
    }
  });
})();
