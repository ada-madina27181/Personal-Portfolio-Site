(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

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

  function completeChallenge(challenge, feedback, controls) {
    controls.forEach(function (control) {
      control.disabled = true;
    });
    var world = window.portfolioContent.resumeGame.worlds.find(function (item) {
      return item.id === challenge.worldId;
    });
    var hadBadge = world && game.save.getProgress().badgeIds.indexOf(world.badgeId) !== -1;
    game.save.completeChallenge(challenge.id, 25);
    var hasBadge = world && game.save.getProgress().badgeIds.indexOf(world.badgeId) !== -1;
    feedback.textContent = hasBadge && !hadBadge
      ? "Challenge complete. Badge earned."
      : "Challenge complete.";
    window.dispatchEvent(new CustomEvent("resume-game-progress"));
  }

  function renderLogicChallenge(container, challenge, completed) {
    var roundIndex = 0;
    var state = [];
    var section = element("section", "project-world__challenge");
    var description = element("p", "project-world__instructions",
      "Set the inputs for each gate, then check the output.");
    var roundLabel = element("h5", "project-world__round", "");
    var inputs = element("div", "project-world__inputs");
    var output = element("p", "project-world__output", "");
    var feedback = element("p", "project-world__feedback", "");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    var actions = element("div", "project-world__actions");
    var check = element("button", "button button--primary", "Check Output");
    check.type = "button";
    var hint = element("button", "button button--secondary", "Hint");
    hint.type = "button";
    actions.appendChild(check);
    actions.appendChild(hint);
    game.addShowAnswers(actions, feedback, function () {
      return challenge.rounds.map(function (round) {
        return round.gate + ": inputs " + round.inputs.join(", ") + " → output " + round.targetOutput;
      }).join("\n");
    });

    function renderRound() {
      var round = challenge.rounds[roundIndex];
      state = round.inputs.map(function () { return 0; });
      roundLabel.textContent = "Gate " + (roundIndex + 1) + " of " +
        challenge.rounds.length + ": " + round.gate;
      inputs.replaceChildren();
      state.forEach(function (value, inputIndex) {
        var button = element("button", "project-world__input", "Input " +
          (inputIndex + 1) + ": " + value);
        button.type = "button";
        button.setAttribute("aria-pressed", "false");
        button.disabled = completed;
        button.addEventListener("click", function () {
          state[inputIndex] = state[inputIndex] ? 0 : 1;
          button.textContent = "Input " + (inputIndex + 1) + ": " + state[inputIndex];
          button.setAttribute("aria-pressed", state[inputIndex] ? "true" : "false");
          output.textContent = "";
        });
        inputs.appendChild(button);
      });
      output.textContent = "";
    }

    check.disabled = completed;
    hint.disabled = completed;
    if (completed) {
      feedback.textContent = "Challenge complete.";
    }
    check.addEventListener("click", function () {
      var round = challenge.rounds[roundIndex];
      var actual = round.gate === "AND"
        ? Number(state.every(function (value) { return value === 1; }))
        : round.gate === "OR"
          ? Number(state.some(function (value) { return value === 1; }))
          : Number(!state[0]);
      output.textContent = "Output: " + actual;
      if (actual !== round.targetOutput) {
        feedback.textContent = "Try another input combination.";
        return;
      }

      roundIndex += 1;
      if (roundIndex === challenge.rounds.length) {
        completeChallenge(challenge, feedback, [check, hint].concat(
          Array.prototype.slice.call(inputs.querySelectorAll("button"))
        ));
        return;
      }
      feedback.textContent = "Correct output. Continue to the next gate.";
      renderRound();
    });
    hint.addEventListener("click", function () {
      var round = challenge.rounds[roundIndex];
      state = round.inputs.slice();
      Array.prototype.forEach.call(inputs.querySelectorAll("button"), function (button, index) {
        button.textContent = "Input " + (index + 1) + ": " + state[index];
        button.setAttribute("aria-pressed", state[index] ? "true" : "false");
      });
      feedback.textContent = "Hint applied.";
    });

    section.appendChild(element("h4", "", "Logic Gates"));
    section.appendChild(description);
    section.appendChild(roundLabel);
    section.appendChild(inputs);
    section.appendChild(output);
    section.appendChild(actions);
    section.appendChild(feedback);
    if (!completed) {
      renderRound();
    } else {
      roundLabel.textContent = "All three gates";
    }
    container.appendChild(section);
  }

  function renderSequenceChallenge(container, challenge, completed) {
    var section = element("section", "project-world__challenge");
    section.appendChild(element("h4", "", "Hour of AI"));
    section.appendChild(element("p", "project-world__instructions",
      "Arrange the activity steps in a sensible order."));
    var fields = element("div", "project-world__sequence");
    var selects = [];
    var options = challenge.steps.slice().reverse();
    challenge.steps.forEach(function (step, index) {
      var label = element("label", "project-world__sequence-label", "Step " + (index + 1));
      var select = element("select", "project-world__select");
      var prompt = element("option", "", "Choose a step");
      prompt.value = "";
      select.appendChild(prompt);
      options.forEach(function (optionText) {
        var option = element("option", "", optionText);
        option.value = optionText;
        select.appendChild(option);
      });
      label.htmlFor = "hour-ai-step-" + index;
      select.id = label.htmlFor;
      select.disabled = completed;
      fields.appendChild(label);
      fields.appendChild(select);
      selects.push(select);
    });

    var feedback = element("p", "project-world__feedback", "");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    var actions = element("div", "project-world__actions");
    var check = element("button", "button button--primary", "Check Order");
    check.type = "button";
    var hint = element("button", "button button--secondary", "Hint");
    hint.type = "button";
    check.disabled = completed;
    hint.disabled = completed;
    actions.appendChild(check);
    actions.appendChild(hint);
    game.addShowAnswers(actions, feedback, function () {
      return challenge.steps.map(function (step, index) { return (index + 1) + ". " + step; }).join("\n");
    });
    if (completed) {
      feedback.textContent = "Challenge complete.";
    }
    check.addEventListener("click", function () {
      if (selects.some(function (select) { return !select.value; })) {
        feedback.textContent = "Choose a step for each position first.";
        return;
      }
      if (!selects.every(function (select, index) {
        return select.value === challenge.steps[index];
      })) {
        feedback.textContent = "Try a different order.";
        return;
      }
      completeChallenge(challenge, feedback, [check, hint].concat(selects));
    });
    hint.addEventListener("click", function () {
      var index = selects.findIndex(function (select, position) {
        return select.value !== challenge.steps[position];
      });
      if (index === -1) {
        feedback.textContent = "The steps are in order. Check your answer.";
        return;
      }
      selects[index].value = challenge.steps[index];
      feedback.textContent = "Hint applied to one step.";
    });

    section.appendChild(fields);
    section.appendChild(actions);
    section.appendChild(feedback);
    container.appendChild(section);
  }

  function renderRobotChallenge(container, challenge, completed) {
    var section = element("section", "project-world__challenge");
    section.appendChild(element("h4", "", "Robotics"));
    section.appendChild(element("p", "project-world__instructions",
      "Guide the robot to the goal using movement instructions."));
    var grid = element("div", "project-world__grid");
    var feedback = element("p", "project-world__feedback", "");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    var position = { x: challenge.grid.start.x, y: challenge.grid.start.y };
    var moves = [];
    var directionSteps = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };

    function renderGrid() {
      grid.replaceChildren();
      grid.style.setProperty("--robot-columns", challenge.grid.columns);
      for (var y = 0; y < challenge.grid.rows; y += 1) {
        for (var x = 0; x < challenge.grid.columns; x += 1) {
          var cell = element("span", "project-world__cell");
          var isBlocked = challenge.blockedCells.some(function (item) {
            return item.x === x && item.y === y;
          });
          if (isBlocked) {
            cell.classList.add("project-world__cell--blocked");
            cell.textContent = "Circuit";
          } else if (position.x === x && position.y === y) {
            cell.classList.add("project-world__cell--robot");
            cell.textContent = "Robot";
          } else if (challenge.grid.goal.x === x && challenge.grid.goal.y === y) {
            cell.classList.add("project-world__cell--goal");
            cell.textContent = "Goal";
          } else {
            cell.setAttribute("aria-hidden", "true");
          }
          grid.appendChild(cell);
        }
      }
    }

    var controls = element("div", "project-world__actions");
    ["up", "left", "down", "right"].forEach(function (direction) {
      var button = element("button", "button button--secondary", direction);
      button.type = "button";
      button.disabled = completed;
      button.addEventListener("click", function () {
        var delta = directionSteps[direction];
        var next = { x: position.x + delta.x, y: position.y + delta.y };
        var blocked = challenge.blockedCells.some(function (cell) {
          return cell.x === next.x && cell.y === next.y;
        });
        if (next.x < 0 || next.y < 0 || next.x >= challenge.grid.columns ||
          next.y >= challenge.grid.rows || blocked) {
          feedback.textContent = "That step does not fit the path.";
          return;
        }
        position = next;
        moves.push(direction);
        renderGrid();
        feedback.textContent = "Move added. Instructions: " + moves.join(", ");
      });
      controls.appendChild(button);
    });
    var undo = element("button", "button button--secondary", "Undo Move");
    undo.type = "button";
    undo.disabled = completed;
    undo.addEventListener("click", function () {
      var last = moves.pop();
      if (!last) {
        feedback.textContent = "There are no moves to undo.";
        return;
      }
      var delta = directionSteps[last];
      position.x -= delta.x;
      position.y -= delta.y;
      renderGrid();
      feedback.textContent = "Last move removed.";
    });
    var reset = element("button", "button button--secondary", "Reset Route");
    reset.type = "button";
    reset.disabled = completed;
    reset.addEventListener("click", function () {
      position = { x: challenge.grid.start.x, y: challenge.grid.start.y };
      moves = [];
      renderGrid();
      feedback.textContent = "Route reset.";
    });
    controls.appendChild(undo);
    controls.appendChild(reset);
    var hint = element("button", "button button--secondary", "Hint");
    hint.type = "button";
    hint.disabled = completed;
    hint.addEventListener("click", function () {
      feedback.textContent = "One possible route: " + challenge.route.join(", ") + ".";
    });
    var check = element("button", "button button--primary", "Check Route");
    check.type = "button";
    check.disabled = completed;
    check.addEventListener("click", function () {
      if (position.x !== challenge.grid.goal.x || position.y !== challenge.grid.goal.y) {
        feedback.textContent = "The robot has not reached the goal yet.";
        return;
      }
      completeChallenge(challenge, feedback, [check, hint, undo, reset].concat(
        Array.prototype.slice.call(controls.querySelectorAll("button"))
      ));
    });
    if (completed) {
      feedback.textContent = "Challenge complete.";
    }
    section.appendChild(grid);
    section.appendChild(controls);
    section.appendChild(hint);
    section.appendChild(check);
    game.addShowAnswers(section, feedback, function () { return challenge.route.join(", "); });
    section.appendChild(feedback);
    renderGrid();
    container.appendChild(section);
  }

  function renderChallenge(container, challenge) {
    if (!challenge) {
      throw new Error("Innovation Lab challenge data is missing.");
    }
    var completed = game.save.getProgress().completedChallengeIds.indexOf(challenge.id) !== -1;
    if (challenge.type === "logic-gates") {
      renderLogicChallenge(container, challenge, completed);
    } else if (challenge.type === "sequence") {
      renderSequenceChallenge(container, challenge, completed);
    } else if (challenge.type === "robot-route") {
      renderRobotChallenge(container, challenge, completed);
    } else {
      throw new Error("Unsupported Innovation Lab challenge: " + challenge.type);
    }
  }

  function renderDiscoveries(container) {
    var projects = window.portfolioContent.resumeProjects;
    if (!Array.isArray(projects) || projects.length !== 3) {
      throw new Error("Innovation Lab project data is incomplete.");
    }
    var list = element("div", "project-world__discoveries");
    projects.forEach(function (project) {
      var card = element("article", "project-world__card");
      card.appendChild(element("h4", "", project.title));
      card.appendChild(element("p", "project-world__description", project.description));
      if (project.videoUrl) {
        var video = element("a", "project-world__video", project.videoTitle);
        video.href = project.videoUrl;
        video.target = "_blank";
        video.rel = "noopener noreferrer";
        card.appendChild(video);
      }
      list.appendChild(card);
    });
    game.addGallery(list, "innovation-lab");
    container.appendChild(list);
  }

  function render(container, kind, challengeId) {
    container.replaceChildren();
    if (kind === "challenge") {
      var challenge = window.portfolioContent.resumeGame.challenges.find(function (item) {
        return item.id === challengeId;
      });
      renderChallenge(container, challenge);
    } else {
      renderDiscoveries(container);
    }
  }

  game.projectWorld = { render: render };
})();
