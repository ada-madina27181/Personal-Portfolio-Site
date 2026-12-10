(function () {
  "use strict";

  var headerTarget = document.getElementById("site-header");
  var footerTarget = document.getElementById("site-footer");
  var currentPage = document.body.getAttribute("data-page");

  if (headerTarget) {
    headerTarget.innerHTML =
      '<a class="skip-link visually-hidden" href="#main-content">Skip to content</a>' +
      '<header class="site-header">' +
      '  <div class="container header-inner">' +
      '    <a class="brand" href="./index.html" aria-label="Home">' +
      '      <span class="brand__monogram" aria-hidden="true">M</span>' +
      '      <span class="brand__sparkle" aria-hidden="true">✦</span>' +
      "    </a>" +
      '    <nav class="site-nav" id="primary-navigation" aria-label="Main navigation" data-site-navigation>' +
      '      <ul class="site-nav__list">' +
      '        <li><a href="./index.html" data-page-link="home">Home</a></li>' +
      '        <li><a href="./about.html" data-page-link="about">About Me</a></li>' +
      '        <li><a href="./projects.html" data-page-link="projects">Projects</a></li>' +
      '        <li><a href="./contact.html" data-page-link="contact">Contact</a></li>' +
      "      </ul>" +
      "    </nav>" +
      '    <div class="header-actions">' +
      '      <button class="menu-button" type="button" aria-expanded="false" aria-controls="primary-navigation" data-menu-button>Menu</button>' +
      '      <button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false" data-theme-toggle>' +
      '        <svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '          <path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />' +
      "        </svg>" +
      '        <svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '          <circle cx="12" cy="12" r="4" />' +
      '          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />' +
      "        </svg>" +
      '        <span data-theme-label>Dark mode</span>' +
      "      </button>" +
      "    </div>" +
      '    <span class="visually-hidden" role="status" aria-live="polite" data-theme-status></span>' +
      "  </div>" +
      "</header>";

    var currentLink = headerTarget.querySelector('[data-page-link="' + currentPage + '"]');
    if (currentLink) {
      currentLink.setAttribute("aria-current", "page");
    }

    var menuButton = headerTarget.querySelector("[data-menu-button]");
    var navigation = headerTarget.querySelector("[data-site-navigation]");

    if (menuButton && navigation) {
      menuButton.addEventListener("click", function () {
        var isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        navigation.classList.toggle("is-open", !isOpen);
      });

      navigation.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          menuButton.setAttribute("aria-expanded", "false");
          navigation.classList.remove("is-open");
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
          menuButton.setAttribute("aria-expanded", "false");
          navigation.classList.remove("is-open");
          menuButton.focus();
        }
      });
    }
  }

  if (footerTarget) {
    footerTarget.innerHTML =
      '<footer class="site-footer">' +
      '  <span class="footer-sparkle footer-sparkle--one" aria-hidden="true">✦</span>' +
      '  <span class="footer-sparkle footer-sparkle--two" aria-hidden="true">✦</span>' +
      '  <span class="footer-sparkle footer-sparkle--three" aria-hidden="true">✦</span>' +
      '  <div class="container footer-inner">' +
      '    <p>Personal Portfolio</p>' +
      '    <nav class="footer-nav" aria-label="Footer navigation">' +
      '      <ul class="footer-nav__list">' +
      '        <li><a href="./index.html">Home</a></li>' +
      '        <li><a href="./about.html">About Me</a></li>' +
      '        <li><a href="./projects.html">Projects</a></li>' +
      '        <li><a href="./contact.html">Contact</a></li>' +
      "      </ul>" +
      "    </nav>" +
      '    <a class="footer-github" href="https://github.com/ada-madina27181/ada-madina27181.github.io" aria-label="GitHub repository">' +
      '      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '        <path fill="currentColor" d="M12 .297a12 12 0 0 0-3.79 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.419-1.305.762-1.605-2.665-.304-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.292-1.553 3.298-1.23 3.298-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.002 12.002 0 0 0 12 .297" />' +
      "      </svg>" +
      "      <span>GitHub repository</span>" +
      "    </a>" +
      "  </div>" +
      "</footer>";
  }
})();
