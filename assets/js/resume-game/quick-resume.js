(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function create(content, config, container) {
    function element(tag, className, text) {
      var node = document.createElement(tag);
      if (className) {
        node.className = className;
      }
      if (text !== undefined) {
        node.textContent = text;
      }
      return node;
    }

    function appendList(parent, items) {
      if (!items || !items.length) {
        return;
      }
      var list = element("ul", "resume-game__fact-list");
      items.forEach(function (item) {
        list.appendChild(element("li", "", item));
      });
      parent.appendChild(list);
    }

    function appendPhotoSlots(parent, photos) {
      if (!photos || !photos.length) {
        return;
      }

      var gallery = element("div", "resume-game__photo-slots");
      photos.forEach(function (photo) {
        var slot = element("figure", "resume-game__photo-slot");
        if (photo.available) {
          var image = element("img", "resume-game__photo");
          image.src = photo.src;
          image.alt = photo.alt;
          slot.appendChild(image);
        } else {
          slot.appendChild(element("span", "resume-game__photo-placeholder", "Photo slot"));
          slot.appendChild(element("code", "resume-game__photo-filename", photo.src.split("/").pop()));
        }
        gallery.appendChild(slot);
      });
      parent.appendChild(gallery);
    }

    function appendEntry(parent, entry) {
      var card = element("article", "resume-game__resume-card");
      card.appendChild(element("h4", "", entry.title || entry.label));

      if (entry.role) {
        card.appendChild(element("p", "resume-game__resume-meta", entry.role));
      }
      if (entry.period) {
        card.appendChild(element("p", "resume-game__resume-meta", entry.period));
      }
      if (entry.status) {
        card.appendChild(element("p", "resume-game__resume-meta", entry.status));
      }
      if (entry.description) {
        card.appendChild(element("p", "resume-game__resume-description", entry.description));
      }

      appendList(card, entry.details);

      if (entry.photos) {
        appendPhotoSlots(card, entry.photos);
      }
      if (entry.videoUrl) {
        var video = element("a", "resume-game__video-link", entry.videoTitle);
        video.href = entry.videoUrl;
        video.target = "_blank";
        video.rel = "noopener noreferrer";
        card.appendChild(video);
      }

      parent.appendChild(card);
    }

    function resolveDiscovery(discoveryId) {
      var discovery = config.discoveries.find(function (item) { return item.id === discoveryId; });
      if (!discovery) {
        throw new Error("Resume game discovery is missing: " + discoveryId);
      }

      var source = content[discovery.source];
      var entry = Array.isArray(source) && source.find(function (item) {
        return item.id === discovery.entryId;
      });
      if (!entry) {
        throw new Error("Resume game data entry is missing: " + discovery.entryId);
      }
      return entry;
    }

    function render() {
      container.replaceChildren();

      config.worlds.forEach(function (world) {
        var section = element("section", "resume-game__resume-section");
        section.appendChild(element("h3", "", world.title));

        world.discoveryIds.forEach(function (discoveryId) {
          var entry = resolveDiscovery(discoveryId);
          if (Array.isArray(entry.items)) {
            var group = element("article", "resume-game__resume-card");
            group.appendChild(element("h4", "", entry.label));
            appendList(group, entry.items);
            section.appendChild(group);
          } else {
            appendEntry(section, entry);
          }
        });

        container.appendChild(section);
      });
    }

    return { render: render };
  }

  game.quickResume = { create: create };
})();
