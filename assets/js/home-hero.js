(function () {
  "use strict";

  var portrait = document.querySelector("[data-home-hero-portrait]");
  var placeholder = document.querySelector("[data-home-hero-placeholder]");

  if (!portrait || !placeholder) {
    return;
  }

  function showPortrait() {
    if (portrait.naturalWidth === 0) {
      return;
    }

    portrait.hidden = false;
    placeholder.hidden = true;
  }

  function showPlaceholder() {
    portrait.hidden = true;
    placeholder.hidden = false;
  }

  portrait.addEventListener("load", showPortrait);
  portrait.addEventListener("error", showPlaceholder);

  if (portrait.complete) {
    if (portrait.naturalWidth > 0) {
      showPortrait();
    } else {
      showPlaceholder();
    }
  }
})();
