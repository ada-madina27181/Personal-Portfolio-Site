(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function create(canvas, joystick, thumb, options) {
    var config = window.portfolioContent.resumeGame;
    var context = canvas.getContext("2d");
    game.world.create(config);
    var world = game.world;
    var width = 0;
    var height = 0;
    var pixelRatio = 1;
    var animationFrame = null;
    var loopEnabled = false;
    var gameEnabled = false;
    var lastFrameTime = 0;
    var nearbyKey = null;
    var reducedMotion = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

    if (!context) {
      throw new Error("The resume game canvas is not supported by this browser.");
    }

    function themeColors() {
      var styles = window.getComputedStyle(document.documentElement);
      return {
        page: styles.getPropertyValue("--color-page").trim(),
        section: styles.getPropertyValue("--color-section").trim(),
        card: styles.getPropertyValue("--color-card").trim(),
        accent: styles.getPropertyValue("--color-accent").trim(),
        peach: styles.getPropertyValue("--color-peach").trim(),
        yellow: styles.getPropertyValue("--color-yellow").trim(),
        text: styles.getPropertyValue("--color-text").trim(),
        font: window.getComputedStyle(document.body).fontFamily,
        displayFont: styles.getPropertyValue("--font-display").trim(),
        path: styles.getPropertyValue("--color-orbit").trim(),
        glow: styles.getPropertyValue("--color-sparkle-glow").trim(),
        gateFill: styles.getPropertyValue("--color-section-surface").trim(),
        hub: styles.getPropertyValue("--color-accent-soft").trim(),
        player: styles.getPropertyValue("--color-yellow").trim(),
        face: styles.getPropertyValue("--color-on-accent").trim()
      };
    }

    function nearbyInteraction() {
      return world.getNearbyInteraction(game.save.getProgress());
    }

    function updateNearbyInteraction() {
      var nearby = nearbyInteraction();
      var key = nearby ? nearby.kind + ":" + nearby.id : null;
      if (key !== nearbyKey) {
        nearbyKey = key;
        options.onNearbyInteractionChange(nearby);
      }
    }

    function renderFrame(time) {
      if (!width || !height) {
        return;
      }
      var progress = game.save.getProgress();
      world.draw(context, width, height, themeColors(), time, reducedMotion.matches, progress);
      updateNearbyInteraction();
    }

    function animationTick(time) {
      if (!loopEnabled || !gameEnabled || document.hidden) {
        animationFrame = null;
        return;
      }

      var elapsed = lastFrameTime ? (time - lastFrameTime) / 1000 : 0;
      lastFrameTime = time;
      world.move(game.input.getDirection(), elapsed);
      renderFrame(time);

      if (reducedMotion.matches) {
        animationFrame = null;
        loopEnabled = false;
      } else {
        animationFrame = window.requestAnimationFrame(animationTick);
      }
    }

    function startLoop() {
      if (!gameEnabled || document.hidden || loopEnabled) {
        return;
      }
      loopEnabled = true;
      lastFrameTime = 0;
      if (reducedMotion.matches) {
        animationTick(window.performance.now());
      } else {
        animationFrame = window.requestAnimationFrame(animationTick);
      }
    }

    function stopLoop() {
      loopEnabled = false;
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    }

    function dispatchProgress() {
      window.dispatchEvent(new CustomEvent("resume-game-progress"));
    }

    function resize() {
      var bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) {
        return;
      }

      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (!loopEnabled) {
        renderFrame(window.performance.now());
      }
    }

    function start() {
      gameEnabled = true;
      resize();
      startLoop();
    }

    function pause() {
      gameEnabled = false;
      stopLoop();
      game.input.clear();
    }

    function resume() {
      gameEnabled = true;
      resize();
      startLoop();
    }

    function returnToHub() {
      var previousWorld = world.returnToHub();
      nearbyKey = null;
      options.onWorldChange(null, previousWorld);
      renderFrame(window.performance.now());
    }

    function resetPlayer() {
      var previousWorld = world.returnToHub();
      nearbyKey = null;
      options.onWorldChange(null, previousWorld);
      renderFrame(window.performance.now());
    }

    function stop() {
      pause();
      resetPlayer();
    }

    function interact() {
      var nearby = nearbyInteraction();
      if (!nearby) {
        options.onHint("Move closer to an object to interact.");
        return null;
      }

      if (nearby.kind === "gate") {
        if (!game.save.isWorldUnlocked(nearby.worldId)) {
          var lockedIndex = config.worlds.findIndex(function (item) {
            return item.id === nearby.worldId;
          });
          pause();
          options.onInteraction(config.worlds[lockedIndex], {
            kind: "locked",
            label: config.worlds[lockedIndex].title + " is locked",
            message: "Complete " + config.worlds[lockedIndex - 1].title + " first to unlock this world."
          });
          return nearby;
        }
        var enteredWorld = world.enterWorld(nearby.worldId);
        game.save.exploreWorld(enteredWorld.id);
        options.onWorldChange(enteredWorld, null);
        dispatchProgress();
        renderFrame(window.performance.now());
        return nearby;
      }

      if (nearby.kind === "collectible") {
        if (game.save.collectItem(nearby.itemId, 10)) {
          options.onHint("Star collected. 10 XP earned.");
          dispatchProgress();
        } else {
          options.onHint("This star has already been collected.");
        }
        renderFrame(window.performance.now());
        return nearby;
      }

      if (nearby.kind === "exit") {
        returnToHub();
        options.onHint("Returned to the hub.");
        return nearby;
      }

      var activeWorld = world.getCurrentWorld();
      pause();
      options.onInteraction(activeWorld, nearby);
      return nearby;
    }

    function step(x, y) {
      world.step(x, y);
      renderFrame(window.performance.now());
    }

    game.input.create(canvas, joystick, thumb, {
      isGameActive: function () { return gameEnabled; },
      onStep: step,
      onInteract: interact,
      onPause: options.onPause
    });

    canvas.addEventListener("focus", function () {
      options.onHint("Use WASD or arrow keys to move. Press Space or E near an object to interact.");
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopLoop();
      } else if (gameEnabled) {
        startLoop();
      }
    });

    window.addEventListener("resize", resize);
    if (window.ResizeObserver) {
      var resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    }

    var themeObserver = new MutationObserver(function () {
      renderFrame(window.performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        renderFrame(window.performance.now());
      });
    }

    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", function () {
        stopLoop();
        if (gameEnabled) {
          startLoop();
        } else {
          renderFrame(window.performance.now());
        }
      });
    }

    game.engine = {
      start: start,
      pause: pause,
      resume: resume,
      stop: stop,
      resetPlayer: resetPlayer,
      returnToHub: returnToHub,
      interact: interact,
      draw: function () { renderFrame(window.performance.now()); },
      resize: resize,
      getNearbyInteraction: nearbyInteraction,
      getCurrentWorld: world.getCurrentWorld,
      getCurrentWorldId: world.getCurrentWorldId
    };
  }

  game.engine = { create: create };
})();
