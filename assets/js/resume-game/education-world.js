(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function createElement(tag, className, text) {
    var element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function render(container, mode) {
    var education = window.portfolioContent.education;
    if (!Array.isArray(education) || education.length !== 3) {
      throw new Error("Education Kingdom data is incomplete.");
    }

    container.replaceChildren();

    var layout = createElement("div", "education-world");
    var challenge = createElement("section", "education-world__challenge");
    challenge.setAttribute("aria-label", "Education milestone challenge");
    challenge.appendChild(createElement("h4", "", "Put the milestones in the correct order"));

    var instructions = createElement("p", "education-world__instructions",
      "Use Move up and Move down to arrange the milestones.");
    challenge.appendChild(instructions);
    var completed = game.save.getProgress().completedChallengeIds.indexOf(
      "education-milestone-order"
    ) !== -1;

    var list = createElement("ol", "education-world__sequence");
    list.setAttribute("aria-label", "Education milestone order");

    var shuffled = [
      education.find(function (item) { return item.id === "ada-university-education"; }),
      education.find(function (item) { return item.id === "secondary-school-no-39"; }),
      education.find(function (item) { return item.id === "ada-english-preparatory-program"; })
    ];

    function updateList() {
      list.replaceChildren();
      shuffled.forEach(function (item, index) {
        var row = createElement("li", "education-world__step");
        row.dataset.entryId = item.id;

        var label = createElement("span", "education-world__step-label");
        label.appendChild(createElement("strong", "", String(index + 1) + "."));
        label.appendChild(createElement("span", "", item.title));
        row.appendChild(label);

        var controls = createElement("div", "education-world__step-controls");
        var up = createElement("button", "education-world__move", "Move up");
        up.type = "button";
        up.disabled = completed || index === 0;
        up.dataset.direction = "up";
        up.setAttribute("aria-label", "Move " + item.title + " up");

        var down = createElement("button", "education-world__move", "Move down");
        down.type = "button";
        down.disabled = completed || index === shuffled.length - 1;
        down.dataset.direction = "down";
        down.setAttribute("aria-label", "Move " + item.title + " down");

        controls.appendChild(up);
        controls.appendChild(down);
        row.appendChild(controls);
        list.appendChild(row);
      });

      list.querySelectorAll(".education-world__step-controls").forEach(function (controls) {
        controls.querySelectorAll("button").forEach(function (button) {
          button.addEventListener("click", function () {
            var row = button.closest(".education-world__step");
            var currentIndex = shuffled.findIndex(function (item) {
              return item.id === row.dataset.entryId;
            });
            var nextIndex = button.dataset.direction === "up"
              ? currentIndex - 1
              : currentIndex + 1;

            if (nextIndex < 0 || nextIndex >= shuffled.length) {
              return;
            }

            var moved = shuffled.splice(currentIndex, 1)[0];
            shuffled.splice(nextIndex, 0, moved);
            feedback.textContent = "Milestone moved.";
            updateList();
            var nextRow = Array.prototype.find.call(list.children, function (row) {
              return row.dataset.entryId === moved.id;
            });
            var nextButton = nextRow ? nextRow.querySelector("button:not([disabled])") : null;
            if (nextButton) {
              nextButton.focus();
            }
          });
        });
      });
    }

    var feedback = createElement("p", "education-world__feedback", "");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");

    var actions = createElement("div", "education-world__actions");
    var check = createElement("button", "button button--primary", "Check Order");
    check.type = "button";
    check.disabled = completed;

    var hint = createElement("button", "button button--secondary", "Hint");
    hint.type = "button";
    hint.disabled = completed;

    actions.appendChild(check);
    actions.appendChild(hint);
    game.addShowAnswers(actions, feedback, function () {
      return education.slice().sort(function (a, b) { return a.order - b.order; })
        .map(function (item, index) { return (index + 1) + ". " + item.title; }).join("\n");
    });
    challenge.appendChild(list);
    challenge.appendChild(actions);
    challenge.appendChild(feedback);
    if (completed) {
      feedback.textContent = "Challenge complete.";
    }

    check.addEventListener("click", function () {
      var correct = shuffled.every(function (item, index) {
        return item.order === index + 1;
      });

      if (!correct) {
        feedback.textContent = "Not quite yet. Try arranging the milestones from earliest to latest.";
        return;
      }

      feedback.textContent = "Milestones complete.";
      check.disabled = true;
      hint.disabled = true;
      list.querySelectorAll("button").forEach(function (button) {
        button.disabled = true;
      });

      if (game.save.completeChallenge("education-milestone-order", 25)) {
        feedback.textContent = "Milestone complete. Badge earned.";
        window.dispatchEvent(new CustomEvent("resume-game-progress"));
      } else {
        feedback.textContent = "Milestones complete.";
      }
    });

    hint.addEventListener("click", function () {
      feedback.textContent = "Start with Secondary School No. 39, Ganja, Azerbaijan.";
    });

    updateList();

    var discovery = createElement("section", "education-world__discovery");
    discovery.setAttribute("aria-labelledby", "education-discovery-title");
    discovery.appendChild(createElement("h4", "education-world__discovery-title", "Discoveries"));

    education.forEach(function (entry) {
      var card = createElement("article", "education-world__card");
      card.appendChild(createElement("h5", "", entry.title));

      var listDetails = createElement("ul", "");
      entry.details.forEach(function (detail) {
        listDetails.appendChild(createElement("li", "", detail));
      });
      card.appendChild(listDetails);
      game.appendScores(card, entry.scores);
      discovery.appendChild(card);
    });
    game.addGallery(discovery, "education-kingdom");

    layout.appendChild(mode === "challenge" ? challenge : discovery);
    container.appendChild(layout);
  }

  game.educationWorld = { render: render };
})();
