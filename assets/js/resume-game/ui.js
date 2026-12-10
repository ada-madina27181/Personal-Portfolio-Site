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
  var activeNearbyWorldId = null;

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
    focusCanvas();
  }

  function startNewJourney() {
    game.save.reset();
    game.engine.resetPlayer();
    updateProgress();
    showPlayScreen();
    announce("New journey started.");
  }

  function updateNearbyWorld(world) {
    if (world) {
      activeNearbyWorldId = world.id;
      questText.textContent = "Near " + world.title + ". Press E or Space to interact.";
      announce(world.title + " is nearby.");
    } else {
      questText.textContent = "Walk to a gate and press E or Space when close.";
      if (activeNearbyWorldId) {
        activeNearbyWorldId = null;
        announce("Returned to the hub.");
      }
    }
  }

  function performHint() {
    var nearby = game.engine.getNearbyWorld();
    announce(nearby
      ? "Move closer to " + nearby.title + " and press E or Space to interact."
      : "Follow a glowing path to any world gate. Press E or Space when close.");
  }

  function resetProgress() {
    game.save.reset();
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
      panels.closeGate();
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
    onGate: panels.openGate,
    onHint: announce,
    onNearbyWorldChange: updateNearbyWorld
  });

  game.save.setStatusHandler(function (message) {
    storageStatus.textContent = message;
    if (message) {
      announce(message);
    } else {
      announce("");
    }
  });

  window.addEventListener("resume-game-progress", updateProgress);
  updateProgress();
})();
