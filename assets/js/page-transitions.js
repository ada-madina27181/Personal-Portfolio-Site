(function () {
  "use strict";

  var root = document.documentElement;
  var storageKey = "madina-page-transition";
  var reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var sessionStore;
  var isNavigating = false;
  var entranceTimer = 0;

  if (
    !reducedMotion ||
    reducedMotion.matches ||
    !window.CSS ||
    !window.CSS.supports ||
    !window.CSS.supports("animation-name", "veil-in")
  ) {
    return;
  }

  function writePendingState() {
    try {
      sessionStore.setItem(storageKey, "enter");
      return true;
    } catch (error) {
      return false;
    }
  }

  function clearPendingState() {
    try {
      sessionStore.removeItem(storageKey);
    } catch (error) {
      return;
    }
  }

  function clearEntranceTimer() {
    if (entranceTimer) {
      window.clearTimeout(entranceTimer);
      entranceTimer = 0;
    }
  }

  try {
    sessionStore = window.sessionStorage;
    sessionStore.setItem(storageKey + "-check", "1");
    sessionStore.removeItem(storageKey + "-check");
  } catch (error) {
    return;
  }

  function startEntrance(restart) {
    clearEntranceTimer();

    if (reducedMotion.matches) {
      root.removeAttribute("data-page-transition");
      clearPendingState();
      return;
    }

    if (restart) {
      root.removeAttribute("data-page-transition");
      // Reapply the entrance animation when a cached page returns.
      void root.offsetWidth;
    }

    root.setAttribute("data-page-transition", "entering");
    entranceTimer = window.setTimeout(function () {
      if (root.getAttribute("data-page-transition") === "entering") {
        root.removeAttribute("data-page-transition");
      }
      entranceTimer = 0;
    }, 720);
  }

  try {
    if (sessionStore.getItem(storageKey) === "enter") {
      clearPendingState();
      startEntrance(false);
    }
  } catch (error) {
    clearPendingState();
  }

  document.addEventListener("click", function (event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      reducedMotion.matches
    ) {
      return;
    }

    var link = event.target.closest ? event.target.closest("a[href]") : null;
    if (!link || link.hasAttribute("download")) {
      return;
    }

    var target = link.getAttribute("target");
    if (target && target.toLowerCase() !== "_self") {
      return;
    }

    var destination;
    try {
      destination = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }

    if (
      destination.origin !== window.location.origin ||
      (destination.pathname === window.location.pathname &&
        destination.search === window.location.search)
    ) {
      return;
    }

    if (isNavigating) {
      event.preventDefault();
      return;
    }

    if (!writePendingState()) {
      return;
    }

    event.preventDefault();
    isNavigating = true;
    clearEntranceTimer();
    root.setAttribute("data-page-transition", "leaving");

    window.setTimeout(function () {
      if (reducedMotion.matches) {
        root.removeAttribute("data-page-transition");
      }
      window.location.assign(destination.href);
    }, 300);
  });

  window.addEventListener("pagehide", function () {
    clearEntranceTimer();

    if (reducedMotion.matches) {
      root.removeAttribute("data-page-transition");
      clearPendingState();
      return;
    }

    if (writePendingState()) {
      root.setAttribute("data-page-transition", "leaving");
    }
  });

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      clearPendingState();
      startEntrance(true);
    }
  });
})();
