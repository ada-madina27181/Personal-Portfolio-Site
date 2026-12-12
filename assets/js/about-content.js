(function () {
  "use strict";

  var content = window.portfolioContent;
  var iconPaths = {
    sparkle: [
      "M12 2.8 14.5 9.5 21.2 12l-6.7 2.5L12 21.2l-2.5-6.7L2.8 12l6.7-2.5L12 2.8Z",
      "M19 3.5v3m-1.5-1.5h3"
    ],
    arrow: ["M4 12h15m-6-6 6 6-6 6"],
    flower: [
      "M12 11c-2-2.1-2.2-4.5-.8-5.8C12.8 3.6 15 5 15 7c0 1.3-.9 2.8-3 4Z",
      "M13 12c2.1-2 4.5-2.2 5.8-.8 1.6 1.6.2 3.8-1.8 3.8-1.3 0-2.8-.9-4-3Z",
      "M12 13c2 2.1 2.2 4.5.8 5.8C11.2 20.4 9 19 9 17c0-1.3.9-2.8 3-4Z",
      "M11 12c-2.1 2-4.5 2.2-5.8.8C3.6 11.2 5 9 7 9c1.3 0 2.8.9 4 3Z",
      "M12 10.3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z"
    ],
    connection: [
      "M4 19c.5-3 2.1-4.7 4.5-4.7S12.5 16 13 19",
      "M7 8.2a2.1 2.1 0 1 0 4.2 0 2.1 2.1 0 0 0-4.2 0Z",
      "M11.5 14.7c.8-1.5 2-2.3 3.7-2.3 2.4 0 4 1.6 4.5 4.6",
      "M14 6.7a2.1 2.1 0 1 0 4.2 0 2.1 2.1 0 0 0-4.2 0Z"
    ],
    heart: [
      "M20.2 8.6c0 5-8.2 10-8.2 10s-8.2-5-8.2-10a4 4 0 0 1 7-2.6L12 7.4l1.2-1.4a4 4 0 0 1 7 2.6Z"
    ],
    growth: [
      "M12 21v-9",
      "M12 15c-4.8 0-7.4-2.8-7.4-7.4 4.7 0 7.4 2.6 7.4 7.4Z",
      "M12 12.5c0-4.7 2.7-7.4 7.4-7.4 0 4.6-2.6 7.4-7.4 7.4Z"
    ],
    creativity: [
      "M12 2.8 14.4 9.6 21.2 12l-6.8 2.4L12 21.2l-2.4-6.8L2.8 12l6.8-2.4L12 2.8Z"
    ],
    difference: [
      "M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4",
      "M12 8.5v7M8.5 12h7"
    ],
    future: [
      "M12 3.2 14.4 9.6 20.8 12l-6.4 2.4L12 20.8l-2.4-6.4L3.2 12l6.4-2.4L12 3.2Z",
      "M19 3.5v3m-1.5-1.5h3"
    ]
  };

  function getData(key) {
    var value = content && content[key];
    if (!value || typeof value !== "object") {
      throw new Error("About content data is missing for " + key + ".");
    }
    return value;
  }

  function getTarget(selector, name) {
    var target = document.querySelector(selector);
    if (!target) {
      throw new Error("About content target is missing for " + name + ".");
    }
    return target;
  }

  function requireText(value, name) {
    if (typeof value !== "string") {
      throw new Error("About content text is missing for " + name + ".");
    }
    return value;
  }

  function setText(target, text, name) {
    target.textContent = requireText(text, name);
  }

  // Same text as setText, but the last word is set in the italic accent style.
  function setHeading(target, text, name) {
    var words = requireText(text, name).split(" ");
    var lastWord = words.pop();
    var accent = document.createElement("span");

    target.textContent = "";
    if (words.length) {
      target.appendChild(document.createTextNode(words.join(" ") + " "));
    }
    accent.className = "type-accent";
    accent.textContent = lastWord;
    target.appendChild(accent);
  }

  function createIcon(name, className) {
    var paths = iconPaths[name];
    if (!paths) {
      throw new Error("Unknown About icon: " + name + ".");
    }

    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    paths.forEach(function (pathData) {
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", pathData);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "1.5");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
    });

    return svg;
  }

  function showFallback(image, fallback) {
    image.addEventListener("error", function () {
      image.hidden = true;
      fallback.hidden = false;
    });
  }

  function renderIntroduction(data) {
    var copy = getTarget("[data-about-introduction]", "introduction");
    var image = getTarget("[data-about-portrait]", "portrait");
    var fallback = getTarget("[data-about-portrait-fallback]", "portrait fallback");

    setText(copy, data.text, "introduction");
    setText(getTarget("[data-about-intro-highlight]", "introduction highlight"), data.highlight, "introduction highlight");
    image.alt = requireText(data.portraitAlt, "portrait alt text");
    showFallback(image, fallback);
    image.src = requireText(data.portraitSrc, "portrait path");
  }

  function renderDrive(data) {
    var section = getTarget('[data-about-section="drive"]', "What Drives Me");
    var iconTarget = section.querySelector("[data-about-icon]");
    var heading = section.querySelector("[data-about-heading]");
    var copy = section.querySelector("[data-about-copy]");
    var arrow = section.querySelector(".about-drive__arrow");

    if (!iconTarget || !heading || !copy || !arrow) {
      throw new Error("What Drives Me content targets are missing.");
    }

    iconTarget.appendChild(createIcon(data.icon, "about-drive__icon"));
    arrow.appendChild(createIcon("arrow", "about-drive__arrow-icon"));
    setHeading(heading, data.heading, "What Drives Me heading");
    setText(copy, data.text, "What Drives Me");
  }

  function renderInterests(data) {
    var section = getTarget('[data-about-section="interests"]', "Beyond Academics");
    var heading = section.querySelector("[data-about-heading]");
    var copy = section.querySelector("[data-about-copy]");
    var iconTarget = section.querySelector("[data-about-icon]");
    var list = section.querySelector("[data-about-interest-list]");

    if (!heading || !copy || !iconTarget || !list || !Array.isArray(data.items)) {
      throw new Error("Beyond Academics content targets or data are missing.");
    }

    setHeading(heading, data.heading, "Beyond Academics heading");
    setText(copy, data.text, "Beyond Academics");
    iconTarget.appendChild(createIcon("flower", "about-interests__icon"));

    data.items.forEach(function (item) {
      if (!item || typeof item !== "object") {
        throw new Error("A Beyond Academics item is invalid.");
      }

      var listItem = document.createElement("li");
      var figure = document.createElement("figure");
      var frame = document.createElement("div");
      var caption = document.createElement("figcaption");

      listItem.className = "about-interest";
      figure.className = "about-interest__figure";
      frame.className = "about-interest__frame";
      caption.className = "about-interest__label";

      if (item.image) {
        var image = document.createElement("img");
        var fallback = document.createElement("span");
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        image.width = item.width || 675;
        image.height = item.height || 1200;
        fallback.className = "about-interest__placeholder";
        fallback.setAttribute("aria-hidden", "true");
        fallback.hidden = true;
        showFallback(image, fallback);
        image.src = requireText(item.image, "interest image path");
        frame.appendChild(image);
        frame.appendChild(fallback);
      } else {
        var placeholder = document.createElement("span");
        placeholder.className = "about-interest__placeholder";
        placeholder.setAttribute("aria-hidden", "true");
        frame.appendChild(placeholder);
      }

      setText(caption, item.label, "interest label");
      figure.appendChild(frame);
      figure.appendChild(caption);
      listItem.appendChild(figure);
      list.appendChild(listItem);
    });
  }

  function renderValues(data) {
    var section = getTarget('[data-about-section="values"]', "What Matters to Me");
    var heading = section.querySelector("[data-about-heading]");
    var list = section.querySelector("[data-about-value-list]");

    if (!heading || !list || !Array.isArray(data.items)) {
      throw new Error("What Matters to Me content targets or data are missing.");
    }

    setHeading(heading, data.heading, "What Matters to Me heading");

    data.items.forEach(function (item) {
      if (!item || typeof item !== "object") {
        throw new Error("A What Matters to Me value is invalid.");
      }

      var listItem = document.createElement("li");
      var article = document.createElement("article");
      var label = document.createElement("h3");
      var description = document.createElement("p");

      listItem.className = "about-value-item";
      article.className = "about-value-card";
      article.appendChild(createIcon(item.icon, "about-value-card__icon"));
      setText(label, item.label, "value label");
      setText(description, item.description, "value description");
      article.appendChild(label);
      article.appendChild(description);
      listItem.appendChild(article);
      list.appendChild(listItem);
    });
  }

  function renderFuture(data) {
    var section = getTarget('[data-about-section="future"]', "My Perspective on the Future");
    var heading = section.querySelector("[data-about-heading]");
    var iconTarget = section.querySelector("[data-about-icon]");
    var copy = section.querySelector("[data-about-copy]");
    var highlight = section.querySelector("[data-about-highlight]");

    if (!heading || !iconTarget || !copy || !highlight) {
      throw new Error("My Perspective on the Future content targets are missing.");
    }

    setHeading(heading, data.heading, "My Perspective on the Future heading");
    setText(copy, data.text, "My Perspective on the Future");
    setText(highlight, data.highlight, "future highlight");
    iconTarget.appendChild(createIcon("future", "about-future__icon"));
  }

  renderIntroduction(getData("aboutIntroduction"));
  renderDrive(getData("aboutDrive"));
  renderInterests(getData("aboutInterests"));
  renderValues(getData("aboutValues"));
  renderFuture(getData("aboutFuture"));
})();
