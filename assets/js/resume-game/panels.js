(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function create(root, canvas, quickResume, announce) {
    var pauseDialog = root.querySelector('[data-game-dialog="pause"]');
    var quickResumeDialog = root.querySelector('[data-game-dialog="quick-resume"]');
    var gateDialog = root.querySelector('[data-game-dialog="gate"]');
    var gateTitle = root.querySelector("[data-game-gate-title]");
    var worldContent = root.querySelector("[data-game-world-content]");
    var mode = "start";
    var quickResumeReturn = null;
    var gateReturn = null;
    var pauseReturnTrigger = null;

    if (!pauseDialog || !quickResumeDialog || !gateDialog || !gateTitle) {
      throw new Error("Resume game dialogs are missing.");
    }

    if (typeof pauseDialog.showModal !== "function" ||
      typeof quickResumeDialog.showModal !== "function" ||
      typeof gateDialog.showModal !== "function") {
      throw new Error("This browser does not support accessible game dialogs.");
    }

    function closeIfOpen(dialog) {
      if (dialog.open) {
        dialog.close();
      }
    }

    function focusCanvas() {
      window.requestAnimationFrame(function () {
        canvas.focus({ preventScroll: true });
      });
    }

    function showPause() {
      if (mode !== "playing") {
        return;
      }
      mode = "paused";
      game.engine.pause();
      pauseDialog.showModal();
      pauseDialog.querySelector('[data-game-action="resume"]').focus();
      announce("Game paused.");
    }

    function resume() {
      closeIfOpen(pauseDialog);
      mode = "playing";
      game.engine.resume();
      focusCanvas();
      announce("Game resumed.");
    }

    function openQuickResume(trigger) {
      if (quickResumeDialog.open) {
        return;
      }

      var returnMode = mode;
      if (pauseDialog.open) {
        pauseReturnTrigger = trigger;
        closeIfOpen(pauseDialog);
        returnMode = "paused";
        mode = "paused";
      } else if (mode === "playing") {
        game.engine.pause();
        mode = "quick-resume";
        returnMode = "playing";
      }

      quickResumeReturn = {
        mode: returnMode,
        trigger: trigger
      };
      quickResume.render();
      quickResumeDialog.showModal();
      quickResumeDialog.querySelector('[data-game-action="close-quick-resume"]').focus();
      announce("Quick Resume opened.");
    }

    function closeQuickResume() {
      if (!quickResumeDialog.open) {
        return;
      }
      closeIfOpen(quickResumeDialog);

      var returnState = quickResumeReturn || { mode: "start", trigger: null };
      quickResumeReturn = null;
      if (returnState.mode === "playing") {
        mode = "playing";
        game.engine.resume();
        if (returnState.trigger) {
          returnState.trigger.focus();
        }
      } else if (returnState.mode === "paused") {
        mode = "paused";
        pauseDialog.showModal();
        var trigger = pauseReturnTrigger || root.querySelector('[data-game-action="resume"]');
        trigger.focus();
        pauseReturnTrigger = null;
      } else {
        mode = "start";
        if (returnState.trigger) {
          returnState.trigger.focus();
        }
      }
      announce("Quick Resume closed.");
    }

    function openGate(world) {
      if (!world) {
        return;
      }
      gateReturn = {
        mode: mode,
        focusTarget: canvas
      };
      mode = "gate";
      gateTitle.textContent = world.title;
      if (world.id === "education-kingdom" && game.educationWorld) {
        game.educationWorld.render(worldContent);
      } else if (world.id === "experience-world" && game.experienceWorld) {
        game.experienceWorld.render(worldContent);
      } else {
        worldContent.replaceChildren();
        var placeholder = document.createElement("p");
        placeholder.textContent = "This world will open in a later milestone.";
        worldContent.appendChild(placeholder);
      }
      gateDialog.showModal();
      gateDialog.querySelector('[data-game-action="close-gate"]').focus();
      announce(world.title + " opened.");
    }

    function closeGate() {
      if (!gateDialog.open) {
        return;
      }
      closeIfOpen(gateDialog);
      var returnState = gateReturn || { mode: "playing", focusTarget: canvas };
      gateReturn = null;
      if (returnState.mode === "playing" || returnState.mode === "gate") {
        mode = "playing";
        game.engine.resume();
        returnState.focusTarget.focus({ preventScroll: true });
      } else {
        mode = returnState.mode;
      }
      announce("Returned to the hub.");
    }

    function closeAll() {
      closeIfOpen(pauseDialog);
      closeIfOpen(quickResumeDialog);
      closeIfOpen(gateDialog);
    }

    function focusAfterReset(startButton) {
      if (pauseDialog.open) {
        pauseDialog.querySelector('[data-game-action="resume"]').focus();
      } else {
        startButton.focus();
      }
    }

    root.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mode === "playing" &&
        !pauseDialog.open && !quickResumeDialog.open && !gateDialog.open) {
        event.preventDefault();
        showPause();
      }
    });

    pauseDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      resume();
    });
    quickResumeDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeQuickResume();
    });
    gateDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeGate();
    });

    return {
      getMode: function () { return mode; },
      setMode: function (nextMode) { mode = nextMode; },
      showPause: showPause,
      resume: resume,
      openQuickResume: openQuickResume,
      closeQuickResume: closeQuickResume,
      openGate: openGate,
      closeGate: closeGate,
      closeAll: closeAll,
      focusAfterReset: focusAfterReset
    };
  }

  game.panels = { create: create };
})();
