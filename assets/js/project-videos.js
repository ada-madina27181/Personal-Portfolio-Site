(function () {
  "use strict";

  var apiPromise;

  function getVideoId(href) {
    if (!href) {
      return "";
    }

    var url;
    try {
      url = new URL(href, window.location.href);
    } catch (error) {
      return "";
    }

    var videoId = "";
    if (url.hostname === "youtu.be") {
      videoId = url.pathname.split("/")[1] || "";
    } else if (url.hostname === "youtube.com" || url.hostname === "www.youtube.com") {
      videoId = url.searchParams.get("v") || url.pathname.split("/")[2] || "";
    }

    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : "";
  }

  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) {
      return Promise.resolve(window.YT);
    }
    if (apiPromise) {
      return apiPromise;
    }

    apiPromise = new Promise(function (resolve, reject) {
      window.onYouTubeIframeAPIReady = function () {
        resolve(window.YT);
      };

      var script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = reject;
      document.head.appendChild(script);
    });

    return apiPromise;
  }

  Array.prototype.forEach.call(
    document.querySelectorAll(".project-card__poster"),
    function (poster, index) {
      var card = poster.closest(".project-card");
      var media = poster.closest(".project-card__media");
      var title = card.querySelector(".project-card__body h2").textContent.trim();
      var link = card.querySelector('.project-card__body a[href*="youtu"]');
      var videoId = getVideoId(link && link.href);
      var image = poster.querySelector("img");

      if (!image) {
        image = document.createElement("img");
        poster.appendChild(image);
      }

      image.src = poster.dataset.posterSrc ||
        "https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg";
      image.alt = poster.dataset.posterAlt ||
        "Thumbnail of the " + title + " project video";

      if (!videoId || !media) {
        poster.disabled = true;
        return;
      }

      poster.addEventListener("click", function () {
        var mount = document.createElement("div");
        mount.className = "project-card__player";
        mount.id = "project-video-player-" + index;
        media.replaceChildren(mount);

        var player;
        var fallbackShown = false;
        var fallbackTimer = window.setTimeout(showFallback, 9000);

        function showFallback() {
          if (fallbackShown) {
            return;
          }
          fallbackShown = true;
          window.clearTimeout(fallbackTimer);
          if (player) {
            player.destroy();
          }

          var fallback = document.createElement("a");
          fallback.className = "project-card__video-fallback";
          fallback.href = link.href;
          fallback.target = "_blank";
          fallback.rel = "noopener noreferrer";
          fallback.textContent = "Open on YouTube";
          media.replaceChildren(fallback);
          fallback.focus();
        }

        loadYouTubeApi().then(function (youtube) {
          if (fallbackShown) {
            return;
          }
          player = new youtube.Player(mount, {
            videoId: videoId,
            playerVars: { autoplay: 1, playsinline: 1 },
            events: {
              onReady: function (event) {
                window.clearTimeout(fallbackTimer);
                event.target.playVideo();
              },
              onError: showFallback
            }
          });
        }).catch(showFallback);
      });
    }
  );
})();
