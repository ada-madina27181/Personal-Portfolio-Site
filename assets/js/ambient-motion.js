(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var butterflyLayer = null;
  var parallaxFrame = 0;
  var pointerX = 0;
  var pointerY = 0;

  if (!body) {
    return;
  }

  function isLightTheme() {
    return root.getAttribute("data-theme") !== "dark";
  }

  function motionIsAllowed() {
    return !reducedMotion || !reducedMotion.matches;
  }

  function getRevealTargets() {
    return document.querySelectorAll(
      "main > .page-heading, main > .home-hero, main > .content-grid, " +
      "main > .project-grid, main > section.content-card, " +
      ".content-grid > .content-card, .project-grid > .project-card"
    );
  }

  function setupScrollReveals() {
    var targets = getRevealTargets();
    var index;

    for (index = 0; index < targets.length; index += 1) {
      targets[index].classList.add("motion-reveal");
      targets[index].style.setProperty(
        "--motion-reveal-delay",
        Math.min(index % 5, 4) * 75 + "ms"
      );
    }

    if (!motionIsAllowed() || !("IntersectionObserver" in window)) {
      for (index = 0; index < targets.length; index += 1) {
        targets[index].classList.add("is-visible");
      }
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach(function (target) {
      observer.observe(target);
    });
  }

  function createButterfly(index, settings) {
    var flight = document.createElement("span");
    flight.className = "butterfly-flight butterfly-flight--" + (index + 1);
    flight.setAttribute("aria-hidden", "true");
    flight.style.setProperty("--flight-top", settings.top);
    flight.style.setProperty("--flight-size", settings.size);
    flight.style.setProperty("--flight-duration", settings.duration);
    flight.style.setProperty("--flight-delay", settings.delay);
    flight.style.setProperty("--flight-path", settings.path);
    flight.style.setProperty("--flight-opacity", settings.opacity);
    flight.style.setProperty("--flap-duration", settings.flap);
    flight.style.setProperty("--sway-duration", settings.sway);
    flight.innerHTML =
      '<svg viewBox="0 0 64 48" aria-hidden="true" focusable="false">' +
      '  <g class="butterfly-wing butterfly-wing--left">' +
      '    <path d="M32 22C25 5 11 2 5 11 1 18 10 27 30 29Z" fill="' + settings.upper + '" fill-opacity=".92"/>' +
      '    <path d="M31 25C22 20 12 26 13 36c1 7 10 8 18-5Z" fill="' + settings.lower + '" fill-opacity=".9"/>' +
      '    <path class="butterfly-vein" d="M31 24 11 10m18 18L15 34m14-7L8 19"/>' +
      "  </g>" +
      '  <g class="butterfly-wing butterfly-wing--right">' +
      '    <path d="M32 22c7-17 21-20 27-11 4 7-5 16-25 18Z" fill="' + settings.upper + '" fill-opacity=".92"/>' +
      '    <path d="M33 25c9-5 19 1 18 11-1 7-10 8-18-5Z" fill="' + settings.lower + '" fill-opacity=".9"/>' +
      '    <path class="butterfly-vein" d="m33 24 20-14m-18 18 16 6m-14-7 21-8"/>' +
      "  </g>" +
      '  <path class="butterfly-body" d="M31.2 19.5c1.4-1.6 2.8-.2 2.2 2.4l-.6 9.8c-.2 2.1-1.3 2.1-1.5 0l-.7-9.8c-.2-1 .1-1.8.6-2.4Z"/>' +
      '  <path d="M31.8 20c-1.4-4.1-3.1-5.3-5-5.8m5.4 5.8c1.4-4.1 3.1-5.3 5-5.8" fill="none" stroke="#6C5579" stroke-linecap="round" stroke-width=".8"/>' +
      "</svg>";
    return flight;
  }

  function createMotes() {
    var colors = ["#D3BEE9", "#F0C9C8", "#E3CC92", "#C9B5F0"];
    var fragment = document.createDocumentFragment();
    var index;

    for (index = 0; index < 14; index += 1) {
      var mote = document.createElement("span");
      mote.className = "ambient-mote" + (index > 8 ? " ambient-mote--extra" : "");
      mote.style.setProperty("--mote-x", (index * 37 + 11) % 97 + "%");
      mote.style.setProperty("--mote-y", (index * 53 + 17) % 83 + 8 + "%");
      mote.style.setProperty("--mote-size", 6 + (index * 5) % 15 + "px");
      mote.style.setProperty("--mote-duration", 16 + (index * 7) % 13 + "s");
      mote.style.setProperty("--mote-delay", "-" + (index * 5) % 17 + "s");
      mote.style.setProperty("--mote-drift", (index % 2 ? 1 : -1) * (14 + (index * 11) % 30) + "px");
      mote.style.setProperty("--mote-color", colors[index % colors.length]);
      fragment.appendChild(mote);
    }

    return fragment;
  }

  function removeButterflyLayer() {
    if (butterflyLayer && butterflyLayer.parentNode) {
      butterflyLayer.parentNode.removeChild(butterflyLayer);
    }
    butterflyLayer = null;
  }

  function ensureButterflies() {
    var theme = isLightTheme() ? "light" : "dark";

    if (!motionIsAllowed()) {
      removeButterflyLayer();
      return;
    }

    if (butterflyLayer && butterflyLayer.getAttribute("data-flight-theme") === theme) {
      return;
    }

    removeButterflyLayer();

    var lightButterflies = [
      { top: "19%", size: "3.6rem", duration: "38s", delay: "-17s", path: "butterfly-cross", opacity: "0.62", flap: "640ms", sway: "6s", upper: "#BDA8D7", lower: "#E8CADF" },
      { top: "39%", size: "3rem", duration: "43s", delay: "-29s", path: "butterfly-cross-rev", opacity: "0.62", flap: "560ms", sway: "5.2s", upper: "#DDA8B8", lower: "#F4D6CB" },
      { top: "63%", size: "3.8rem", duration: "41s", delay: "-8s", path: "butterfly-drift", opacity: "0.62", flap: "720ms", sway: "7s", upper: "#C3B0DC", lower: "#E7C5D1" },
      { top: "79%", size: "2.8rem", duration: "35s", delay: "-23s", path: "butterfly-cross-rev-b", opacity: "0.62", flap: "540ms", sway: "4.8s", upper: "#D1ADC4", lower: "#F2D8C8" },
      { top: "8%", size: "1.9rem", duration: "52s", delay: "-11s", path: "butterfly-drift", opacity: "0.5", flap: "480ms", sway: "4.4s", upper: "#CDBBE3", lower: "#F0D3DC" },
      { top: "52%", size: "2.2rem", duration: "47s", delay: "-36s", path: "butterfly-cross-rev-b", opacity: "0.5", flap: "520ms", sway: "5.5s", upper: "#E3B7C2", lower: "#F7DDD0" },
      { top: "90%", size: "1.7rem", duration: "58s", delay: "-20s", path: "butterfly-cross", opacity: "0.45", flap: "460ms", sway: "4.2s", upper: "#C8B4D9", lower: "#EBCFD9" }
    ];
    var darkButterflies = [
      { top: "24%", size: "3rem", duration: "62s", delay: "-21s", path: "butterfly-cross", opacity: "0.5", flap: "700ms", sway: "6.5s", upper: "#B8A1DD", lower: "#E3B8D4" },
      { top: "58%", size: "2.4rem", duration: "70s", delay: "-44s", path: "butterfly-cross-rev", opacity: "0.42", flap: "620ms", sway: "5.4s", upper: "#D6A9C8", lower: "#F0CDBE" },
      { top: "82%", size: "1.9rem", duration: "66s", delay: "-12s", path: "butterfly-drift", opacity: "0.38", flap: "560ms", sway: "4.6s", upper: "#A99BE0", lower: "#D9B6E6" }
    ];
    var butterflies = theme === "light" ? lightButterflies : darkButterflies;
    var index;

    butterflyLayer = document.createElement("div");
    butterflyLayer.className = "ambient-butterflies";
    butterflyLayer.setAttribute("aria-hidden", "true");
    butterflyLayer.setAttribute("data-flight-theme", theme);

    for (index = 0; index < butterflies.length; index += 1) {
      butterflyLayer.appendChild(createButterfly(index, butterflies[index]));
    }

    if (theme === "dark") {
      butterflyLayer.appendChild(createMotes());
    }

    body.appendChild(butterflyLayer);
  }

  function introHasPlayed() {
    try {
      if (window.sessionStorage.getItem("madina-light-intro-seen") === "yes") {
        return true;
      }
      window.sessionStorage.setItem("madina-light-intro-seen", "yes");
      return false;
    } catch (error) {
      return false;
    }
  }

  function startHomeIntro() {
    if (
      body.getAttribute("data-page") !== "home" ||
      !isLightTheme() ||
      !motionIsAllowed() ||
      introHasPlayed()
    ) {
      return;
    }

    var veil = document.createElement("div");
    var particles = document.createElement("div");
    var particleSettings = [
      ["14%", "72%", "5px", "-90ms", "2.2s", "16px", "#E3CC92"],
      ["22%", "52%", "4px", "80ms", "2.5s", "-12px", "#D3BEE9"],
      ["31%", "81%", "6px", "210ms", "2.7s", "20px", "#F0C9C8"],
      ["39%", "41%", "4px", "40ms", "2.1s", "-18px", "#E3CC92"],
      ["48%", "68%", "5px", "160ms", "2.6s", "12px", "#D3BEE9"],
      ["56%", "32%", "4px", "-40ms", "2.4s", "-14px", "#F0C9C8"],
      ["64%", "78%", "6px", "120ms", "2.8s", "18px", "#E3CC92"],
      ["73%", "49%", "4px", "260ms", "2.3s", "-16px", "#D3BEE9"],
      ["82%", "68%", "5px", "20ms", "2.5s", "14px", "#F0C9C8"],
      ["89%", "37%", "4px", "180ms", "2.2s", "-10px", "#E3CC92"],
      ["36%", "22%", "5px", "300ms", "2.7s", "17px", "#D3BEE9"],
      ["68%", "18%", "4px", "100ms", "2.4s", "-15px", "#F0C9C8"]
    ];
    var index;

    veil.className = "cinematic-veil";
    veil.setAttribute("aria-hidden", "true");
    particles.className = "cinematic-particles";
    particles.setAttribute("aria-hidden", "true");

    for (index = 0; index < particleSettings.length; index += 1) {
      var particle = document.createElement("span");
      var values = particleSettings[index];
      particle.className = "cinematic-particle";
      particle.style.setProperty("--particle-x", values[0]);
      particle.style.setProperty("--particle-y", values[1]);
      particle.style.setProperty("--particle-size", values[2]);
      particle.style.setProperty("--particle-delay", values[3]);
      particle.style.setProperty("--particle-duration", values[4]);
      particle.style.setProperty("--particle-drift", values[5]);
      particle.style.setProperty("--particle-color", values[6]);
      particles.appendChild(particle);
    }

    body.appendChild(veil);
    body.appendChild(particles);
    window.setTimeout(function () {
      if (veil.parentNode) {
        veil.parentNode.removeChild(veil);
      }
      if (particles.parentNode) {
        particles.parentNode.removeChild(particles);
      }
    }, 3000);
  }

  function clearParallax() {
    root.style.removeProperty("--light-parallax-x");
    root.style.removeProperty("--light-parallax-y");
    parallaxFrame = 0;
  }

  function handlePointerMove(event) {
    if (!motionIsAllowed() || !isLightTheme() || event.pointerType === "touch") {
      return;
    }

    pointerX = (event.clientX / window.innerWidth - 0.5) * -18;
    pointerY = (event.clientY / window.innerHeight - 0.5) * -14;

    if (!parallaxFrame) {
      parallaxFrame = window.requestAnimationFrame(function () {
        root.style.setProperty("--light-parallax-x", pointerX.toFixed(1) + "px");
        root.style.setProperty("--light-parallax-y", pointerY.toFixed(1) + "px");
        parallaxFrame = 0;
      });
    }
  }

  function setupPointerEffects() {
    if (!motionIsAllowed()) {
      return;
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", clearParallax);

    document.querySelectorAll(".button").forEach(function (button) {
      button.addEventListener("pointermove", function (event) {
        if (!motionIsAllowed() || !isLightTheme() || event.pointerType === "touch") {
          return;
        }
        var rect = button.getBoundingClientRect();
        var x = (event.clientX - rect.left - rect.width / 2) / rect.width;
        var y = (event.clientY - rect.top - rect.height / 2) / rect.height;
        button.style.setProperty("--button-magnet-x", (x * 5).toFixed(1) + "px");
        button.style.setProperty("--button-magnet-y", (y * 4).toFixed(1) + "px");
      });

      button.addEventListener("pointerleave", function () {
        button.style.removeProperty("--button-magnet-x");
        button.style.removeProperty("--button-magnet-y");
      });
    });

    document.querySelectorAll(".project-card").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        if (!motionIsAllowed() || !isLightTheme() || event.pointerType === "touch") {
          return;
        }
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--card-tilt-x", (-y * 5).toFixed(2) + "deg");
        card.style.setProperty("--card-tilt-y", (x * 6).toFixed(2) + "deg");
      });

      card.addEventListener("pointerleave", function () {
        card.style.removeProperty("--card-tilt-x");
        card.style.removeProperty("--card-tilt-y");
      });
    });
  }

  function syncThemeEffects() {
    ensureButterflies();
    if (!isLightTheme()) {
      clearParallax();
    }
  }

  setupScrollReveals();
  setupPointerEffects();
  syncThemeEffects();
  startHomeIntro();

  if ("MutationObserver" in window) {
    new MutationObserver(syncThemeEffects).observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });
  }

  if (reducedMotion) {
    var handleMotionPreferenceChange = function () {
      if (reducedMotion.matches) {
        ensureButterflies();
        clearParallax();
        var targets = getRevealTargets();
        targets.forEach(function (target) {
          target.classList.add("is-visible");
        });
        document.querySelectorAll(".button").forEach(function (button) {
          button.style.removeProperty("--button-magnet-x");
          button.style.removeProperty("--button-magnet-y");
        });
        document.querySelectorAll(".project-card").forEach(function (card) {
          card.style.removeProperty("--card-tilt-x");
          card.style.removeProperty("--card-tilt-y");
        });
      } else {
        ensureButterflies();
      }
    };

    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", handleMotionPreferenceChange);
    } else if (reducedMotion.addListener) {
      reducedMotion.addListener(handleMotionPreferenceChange);
    }
  }
})();
