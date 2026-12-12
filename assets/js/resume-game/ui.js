(function () {
  "use strict";

  var root = document.querySelector("[data-resume-game]");
  if (!root) {
    return;
  }

  var game = window.resumeGame;
  var content = window.portfolioContent;
  var config = content && content.resumeGame;
  var startScreen = root.querySelector('[data-game-screen="start"]');
  var playScreen = root.querySelector('[data-game-screen="play"]');
  var canvas = root.querySelector("[data-game-canvas]");
  var joystick = root.querySelector("[data-game-joystick]");
  var joystickThumb = root.querySelector("[data-game-joystick-thumb]");
  var quickResumeContent = root.querySelector("[data-quick-resume-content]");
  var liveStatus = root.querySelector("[data-game-live-status]");
  var storageStatus = root.querySelector("[data-game-storage-status]");
  var questText = root.querySelector("[data-game-quest]");
  var worldCount = root.querySelector("[data-game-world-count]");
  var xpCount = root.querySelector("[data-game-xp]");
  var badgeCount = root.querySelector("[data-game-badge-count]");
  var activeNearbyId = null;
  var finalShown = false;

  if (!game || !config || !game.save || !game.input || !game.world ||
    !game.engine || !game.quickResume || !startScreen || !playScreen ||
    !canvas || !quickResumeContent || !game.panels) {
    throw new Error("Resume game setup is incomplete.");
  }

  var quickResume = game.quickResume.create(content, config, quickResumeContent);
  var panels = game.panels.create(root, canvas, quickResume, announce);

  function announce(message) {
    if (liveStatus) {
      liveStatus.textContent = message;
    }
  }

  function maybeShowFinal() {
    var progress = game.save.getProgress();
    if (!finalShown && !playScreen.hidden &&
      progress.exploredWorldIds.length === config.worlds.length) {
      finalShown = true;
      panels.showFinal();
    }
  }

  function updateProgress() {
    var progress = game.save.getProgress();
    var hasProgress = game.save.hasProgress();
    var startButton = root.querySelector('[data-game-action="start"]');
    var continueButton = root.querySelector('[data-game-action="continue"]');
    var newJourneyButton = root.querySelector('[data-game-action="new-journey"]');
    var resetButtons = root.querySelectorAll('[data-game-action="reset"]');

    startButton.hidden = hasProgress;
    continueButton.hidden = !hasProgress;
    newJourneyButton.hidden = !hasProgress;
    resetButtons.forEach(function (button) {
      button.hidden = !hasProgress;
    });

    if (worldCount) {
      worldCount.textContent = String(progress.exploredWorldIds.length);
    }
    if (xpCount) {
      xpCount.textContent = String(progress.xp);
    }
    if (badgeCount) {
      badgeCount.textContent = String(progress.badgeIds.length);
    }
  }

  function focusCanvas() {
    window.requestAnimationFrame(function () {
      canvas.focus({ preventScroll: true });
    });
  }

  function showPlayScreen() {
    panels.closeAll();
    startScreen.hidden = true;
    playScreen.hidden = false;
    panels.setMode("playing");
    game.engine.start();
    game.engine.resize();
    updateProgress();
    if (game.save.getProgress().exploredWorldIds.length === config.worlds.length) {
      maybeShowFinal();
    } else {
      focusCanvas();
    }
  }

  function startNewJourney() {
    game.save.reset();
    finalShown = false;
    game.engine.resetPlayer();
    updateProgress();
    showPlayScreen();
    announce("New journey started.");
  }

  function updateNearbyInteraction(target) {
    var nextId = target ? target.kind + ":" + target.id : null;
    if (nextId === activeNearbyId) {
      return;
    }
    activeNearbyId = nextId;

    if (!target) {
      var currentWorld = game.engine.getCurrentWorld();
      questText.textContent = currentWorld
        ? "Explore " + currentWorld.title + ". Find its challenge, discoveries, and star."
        : "Walk to any world gate and press E or Space when close.";
      return;
    }

    if (target.kind === "gate") {
      questText.textContent = "Near " + target.label + (game.save.isWorldUnlocked(target.worldId)
        ? ". Press E or Space to enter."
        : ". Locked until the previous world is completed.");
      announce(target.label + " is nearby.");
    } else {
      questText.textContent = "Near " + target.label + ". Press E or Space to interact.";
      announce(target.label + " is nearby.");
    }
  }

  function updateWorld(world) {
    activeNearbyId = null;
    if (world) {
      questText.textContent = "Explore " + world.title + ". Find its challenge, discoveries, and star.";
      canvas.setAttribute("aria-label", "Interactive " + world.title + " map");
      canvas.textContent = "Interactive " + world.title + " map. Use WASD or arrow keys to move.";
      announce(world.title + " entered.");
    } else {
      questText.textContent = "Walk to any world gate and press E or Space when close.";
      canvas.setAttribute("aria-label", "Interactive hub map with five connected worlds");
      canvas.textContent = "Interactive hub map. Use WASD or arrow keys to move between the five worlds.";
      if (playScreen.hidden === false) {
        announce("Returned to the hub.");
      }
    }
  }

  function performHint() {
    var nearby = game.engine.getNearbyInteraction();
    var currentWorld = game.engine.getCurrentWorld();
    if (nearby) {
      announce("Move closer to " + nearby.label + " and press E or Space to interact.");
    } else if (currentWorld) {
      announce("Explore " + currentWorld.title + " and look for the marked challenge, discoveries, and star.");
    } else {
      announce("Follow a glowing path to any world gate. Press E or Space when close.");
    }
  }

  function resetProgress() {
    game.save.reset();
    finalShown = false;
    game.engine.resetPlayer();
    updateProgress();
    panels.focusAfterReset(root.querySelector('[data-game-action="start"]'));
    announce("Progress reset.");
  }

  function handleAction(action, trigger) {
    if (action === "start" || action === "continue") {
      showPlayScreen();
    } else if (action === "new-journey") {
      startNewJourney();
    } else if (action === "quick-resume") {
      panels.openQuickResume(trigger);
    } else if (action === "close-quick-resume") {
      panels.closeQuickResume();
    } else if (action === "reset") {
      resetProgress();
    } else if (action === "pause") {
      panels.showPause();
    } else if (action === "resume" || action === "close-pause") {
      panels.resume();
    } else if (action === "restart") {
      game.engine.resetPlayer();
      panels.resume();
    } else if (action === "close-gate") {
      panels.closeInteraction();
    } else if (action === "final-return") {
      panels.returnFromFinal();
    } else if (action === "hint") {
      performHint();
    } else if (action === "interact") {
      game.engine.interact();
    }
  }

  root.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-game-action]");
    if (trigger) {
      handleAction(trigger.getAttribute("data-game-action"), trigger);
    }
  });

  game.engine.create(canvas, joystick, joystickThumb, {
    onPause: panels.showPause,
    onInteraction: panels.openInteraction,
    onHint: announce,
    onNearbyInteractionChange: updateNearbyInteraction,
    onWorldChange: updateWorld
  });

  game.save.setStatusHandler(function (message) {
    storageStatus.textContent = message;
    if (message) {
      announce(message);
    } else {
      announce("");
    }
  });

  window.addEventListener("resume-game-progress", function () {
    updateProgress();
    maybeShowFinal();
  });
  updateProgress();
})();
