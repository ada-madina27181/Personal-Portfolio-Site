(function () {
  var frames = Array.prototype.slice.call(
    document.querySelectorAll(".project-card__video")
  );
  var players = [];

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
    } else if (
      url.hostname === "youtube.com" ||
      url.hostname === "www.youtube.com"
    ) {
      videoId =
        url.searchParams.get("v") ||
        url.pathname.split("/")[2] ||
        "";
    }

    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : "";
  }

  frames.forEach(function (frame, index) {
    var card = frame.closest(".project-card");
    var media = frame.closest(".project-card__media");
    var link = card && card.querySelector('.project-card__body a[href*="youtu"]');
    var videoId = getVideoId(link && link.href);

    if (!videoId || !media) {
      frame.remove();
      return;
    }

    frame.id = "project-video-" + index;

    var embedUrl = new URL("https://www.youtube.com/embed/" + videoId);
    embedUrl.searchParams.set("enablejsapi", "1");

    if (window.location.origin !== "null") {
      embedUrl.searchParams.set("origin", window.location.origin);
    }

    frame.src = embedUrl.toString();
    players.push({ frame: frame, media: media });
  });

  if (!players.length) {
    return;
  }

  window.onYouTubeIframeAPIReady = function () {
    players.forEach(function (projectVideo) {
      new window.YT.Player(projectVideo.frame.id, {
        events: {
          onReady: function (event) {
            var iframe = event.target.getIframe();
            iframe.removeAttribute("aria-hidden");
            iframe.removeAttribute("tabindex");
            projectVideo.media.dataset.videoReady = "true";
          },
          onError: function (event) {
            delete projectVideo.media.dataset.videoReady;
            event.target.getIframe().setAttribute("aria-hidden", "true");
            event.target.getIframe().setAttribute("tabindex", "-1");
            event.target.destroy();
          }
        }
      });
    });
  };

  var apiScript = document.createElement("script");
  apiScript.src = "https://www.youtube.com/iframe_api";
  apiScript.async = true;
  document.head.appendChild(apiScript);
})();
