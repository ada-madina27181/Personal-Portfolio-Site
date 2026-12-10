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
      '    <a class="brand" href="./index.html">Madina Babayeva</a>' +
      '    <div class="header-actions">' +
      '      <button class="menu-button" type="button" aria-expanded="false" aria-controls="primary-navigation" data-menu-button>Menu</button>' +
      '      <button class="theme-toggle" type="button" aria-pressed="false" data-theme-toggle>Dark mode</button>' +
      '    </div>' +
      '    <nav class="site-nav" id="primary-navigation" aria-label="Main navigation" data-site-navigation>' +
      '      <ul class="site-nav__list">' +
      '        <li><a href="./index.html" data-page-link="home">Home</a></li>' +
      '        <li><a href="./about.html" data-page-link="about">About Me</a></li>' +
      '        <li><a href="./projects.html" data-page-link="projects">Projects</a></li>' +
      '        <li><a href="./contact.html" data-page-link="contact">Contact</a></li>' +
      "      </ul>" +
      "    </nav>" +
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
      '  <div class="container footer-inner">' +
      '    <p>Personal Portfolio</p>' +
      '    <a href="https://github.com/ada-madina27181/ada-madina27181.github.io" aria-label="GitHub repository">GitHub repository</a>' +
      "  </div>" +
      "</footer>";
  }
})();
