(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function create(canvas, joystick, thumb, options) {
    var config = window.portfolioContent.resumeGame;
    var context = canvas.getContext("2d");
    var world = game.world.create(config);
    var width = 0;
    var height = 0;
    var pixelRatio = 1;
    var animationFrame = null;
    var loopEnabled = false;
    var gameEnabled = false;
    var lastFrameTime = 0;
    var nearbyWorldId = null;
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
        path: styles.getPropertyValue("--color-orbit").trim(),
        glow: styles.getPropertyValue("--color-sparkle-glow").trim(),
        gateFill: styles.getPropertyValue("--color-section-surface").trim(),
        hub: styles.getPropertyValue("--color-accent-soft").trim(),
        player: styles.getPropertyValue("--color-yellow").trim(),
        face: styles.getPropertyValue("--color-on-accent").trim()
      };
    }

    function updateNearbyWorld() {
      var nearby = world.nearbyWorld();
      var id = nearby ? nearby.id : null;
      if (id !== nearbyWorldId) {
        nearbyWorldId = id;
        options.onNearbyWorldChange(nearby);
      }
    }

    function renderFrame(time) {
      if (!width || !height) {
        return;
      }
      context.clearRect(0, 0, width, height);
      world.draw(context, width, height, themeColors(), time, reducedMotion.matches);
      updateNearbyWorld();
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

    function stop() {
      pause();
      world.reset();
      nearbyWorldId = null;
      renderFrame(window.performance.now());
    }

    function resetPlayer() {
      world.reset();
      nearbyWorldId = null;
      renderFrame(window.performance.now());
      options.onNearbyWorldChange(null);
    }

    function interact() {
      var nearby = world.nearbyWorld();
      if (!nearby) {
        options.onHint("Move closer to a world gate to interact.");
        return null;
      }
      pause();
      options.onGate(nearby);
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
      options.onHint("Use WASD or arrow keys to move. Press Space or E near a gate to interact.");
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
      interact: interact,
      draw: function () { renderFrame(window.performance.now()); },
      resize: resize,
      getNearbyWorld: world.nearbyWorld
    };
  }

  game.engine = { create: create };
})();
