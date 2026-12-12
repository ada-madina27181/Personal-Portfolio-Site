(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  // Adds a "Show Answers" button to a quiz; clicking it prints the correct answers in the feedback line.
  game.addShowAnswers = function (parent, feedback, getAnswers) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "button button--secondary";
    button.textContent = "Show Answers";
    button.addEventListener("click", function () {
      feedback.style.whiteSpace = "pre-line";
      feedback.textContent = "Correct answers:\n" + getAnswers();
    });
    parent.appendChild(button);
  };

  // Adds an entry's admission scores (label + slightly bolder value) under its details.
  game.appendScores = function (parent, scores) {
    if (!scores) {
      return;
    }
    var box = document.createElement("div");
    box.className = "game-scores";
    scores.forEach(function (score) {
      var row = document.createElement("p");
      var value = document.createElement("strong");
      value.textContent = score[1];
      row.append(score[0], value);
      box.appendChild(row);
    });
    parent.appendChild(box);
  };

  // Adds the small photo gallery of a world (see "gallery" in the game data) to its details view.
  game.addGallery = function (parent, worldId) {
    var world = window.portfolioContent.resumeGame.worlds.find(function (item) {
      return item.id === worldId;
    });
    var gallery = document.createElement("div");
    gallery.className = "game-gallery";
    ((world && world.gallery) || []).forEach(function (photo) {
      var image = document.createElement("img");
      image.src = photo.src;
      image.alt = photo.alt;
      image.loading = "lazy";
      gallery.appendChild(image);
    });
    parent.appendChild(gallery);
  };

  function create(root, canvas, quickResume, announce) {
    var pauseDialog = root.querySelector('[data-game-dialog="pause"]');
    var quickResumeDialog = root.querySelector('[data-game-dialog="quick-resume"]');
    var interactionDialog = root.querySelector('[data-game-dialog="gate"]');
    var finalDialog = root.querySelector('[data-game-dialog="final"]');
    var interactionTitle = root.querySelector("[data-game-gate-title]");
    var worldContent = root.querySelector("[data-game-world-content]");
    var mode = "start";
    var quickResumeReturn = null;
    var interactionReturn = null;

    if (!pauseDialog || !quickResumeDialog || !interactionDialog || !finalDialog ||
      !interactionTitle || !worldContent) {
      throw new Error("Resume game dialogs are missing.");
    }

    [pauseDialog, quickResumeDialog, interactionDialog, finalDialog].forEach(function (dialog) {
      if (typeof dialog.showModal !== "function") {
        throw new Error("This browser does not support accessible game dialogs.");
      }
    });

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
      var returnInteraction = null;
      if (pauseDialog.open) {
        closeIfOpen(pauseDialog);
        returnMode = "paused";
      } else if (interactionDialog.open) {
        closeIfOpen(interactionDialog);
        returnMode = "interaction";
        returnInteraction = interactionReturn;
      } else if (finalDialog.open) {
        closeIfOpen(finalDialog);
        returnMode = "final";
      } else if (mode === "playing") {
        game.engine.pause();
        returnMode = "playing";
      }

      mode = "quick-resume";
      quickResumeReturn = {
        mode: returnMode,
        trigger: trigger,
        interaction: returnInteraction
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
        pauseDialog.querySelector('[data-game-action="resume"]').focus();
      } else if (returnState.mode === "interaction") {
        mode = "interaction";
        interactionReturn = returnState.interaction;
        interactionDialog.showModal();
        if (returnState.trigger) {
          returnState.trigger.focus();
        }
      } else if (returnState.mode === "final") {
        mode = "final";
        finalDialog.showModal();
        if (returnState.trigger) {
          returnState.trigger.focus();
        }
      } else {
        mode = "start";
        if (returnState.trigger) {
          returnState.trigger.focus();
        }
      }
      announce("Quick Resume closed.");
    }

    function renderInteraction(world, target) {
      if (target.kind === "locked") {
        var message = document.createElement("p");
        message.className = "resume-game__subtitle";
        message.textContent = target.message;
        worldContent.replaceChildren(message);
      } else if (world.id === "education-kingdom" && game.educationWorld) {
        game.educationWorld.render(worldContent, target.kind);
      } else if (world.id === "experience-world" && game.experienceWorld) {
        game.experienceWorld.render(worldContent, target.kind);
      } else if (world.id === "helping-hands-island" && game.volunteeringWorld) {
        game.volunteeringWorld.render(worldContent, target.kind);
      } else if (world.id === "innovation-lab" && game.projectWorld) {
        game.projectWorld.render(worldContent, target.kind, target.challengeId);
      } else if (world.id === "skills-galaxy" && game.skillsWorld) {
        game.skillsWorld.render(worldContent, target.kind, target.challengeId);
      } else {
        throw new Error("Resume game content is missing for " + world.id + ".");
      }
    }

    function openInteraction(world, target) {
      if (!world || !target) {
        return;
      }
      interactionReturn = { mode: mode, focusTarget: canvas };
      mode = "interaction";
      interactionTitle.textContent = target.label || world.title;
      renderInteraction(world, target);
      interactionDialog.showModal();
      interactionDialog.querySelector('[data-game-action="close-gate"]').focus();
      announce((target.kind === "challenge" ? "Challenge opened: " : target.kind === "locked"
        ? "Locked: " : "Discovery opened: ") + (target.label || world.title) + ".");
    }

    function closeInteraction() {
      if (!interactionDialog.open) {
        return;
      }
      closeIfOpen(interactionDialog);
      var returnState = interactionReturn || { mode: "playing", focusTarget: canvas };
      interactionReturn = null;
      if (returnState.mode === "playing" || returnState.mode === "interaction") {
        mode = "playing";
        game.engine.resume();
        returnState.focusTarget.focus({ preventScroll: true });
      } else {
        mode = returnState.mode;
      }
      announce("Returned to the game.");
    }

    function showFinal() {
      if (finalDialog.open) {
        return;
      }
      if (interactionDialog.open || quickResumeDialog.open || pauseDialog.open) {
        return;
      }
      mode = "final";
      game.engine.pause();
      finalDialog.showModal();
      finalDialog.querySelector('[data-game-action="final-return"]').focus();
      announce("All five worlds have been explored.");
    }

    function returnFromFinal() {
      if (!finalDialog.open) {
        return;
      }
      closeIfOpen(finalDialog);
      mode = "playing";
      game.engine.returnToHub();
      game.engine.resume();
      focusCanvas();
      announce("Returned to the hub.");
    }

    function closeAll() {
      closeIfOpen(pauseDialog);
      closeIfOpen(quickResumeDialog);
      closeIfOpen(interactionDialog);
      closeIfOpen(finalDialog);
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
        !pauseDialog.open && !quickResumeDialog.open &&
        !interactionDialog.open && !finalDialog.open) {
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
    interactionDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeInteraction();
    });
    finalDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      returnFromFinal();
    });

    return {
      getMode: function () { return mode; },
      setMode: function (nextMode) { mode = nextMode; },
      showPause: showPause,
      resume: resume,
      openQuickResume: openQuickResume,
      closeQuickResume: closeQuickResume,
      openInteraction: openInteraction,
      closeInteraction: closeInteraction,
      showFinal: showFinal,
      returnFromFinal: returnFromFinal,
      closeAll: closeAll,
      focusAfterReset: focusAfterReset
    };
  }

  game.panels = { create: create };
})();
