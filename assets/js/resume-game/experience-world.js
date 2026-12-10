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

  function render(container) {
    var experiences = window.portfolioContent.experience;
    var challengeData = window.portfolioContent.resumeGame.challenges.find(function (item) {
      return item.id === "experience-coordination";
    });

    if (!Array.isArray(experiences) || !challengeData || !Array.isArray(challengeData.matches)) {
      throw new Error("Experience World data is incomplete.");
    }

    var entries = {};
    experiences.forEach(function (entry) {
      entries[entry.id] = entry;
    });

    var options = experiences.map(function (entry) {
      return { id: entry.id, title: entry.title };
    });
    var matches = challengeData.matches.map(function (item) {
      var entry = entries[item.entryId];
      var detail = entry && entry.details && entry.details[item.detailIndex];
      if (!detail) {
        throw new Error("Experience World match data references a missing responsibility.");
      }
      return { entryId: item.entryId, label: detail };
    });

    container.replaceChildren();

    var layout = createElement("div", "experience-world");
    var scene = createElement("div", "experience-world__scene");
    scene.setAttribute("aria-hidden", "true");
    scene.appendChild(createElement("span", "experience-world__scene-building"));
    scene.appendChild(createElement("span",
      "experience-world__scene-building experience-world__scene-building--community"));
    scene.appendChild(createElement("span", "experience-world__scene-window"));
    scene.appendChild(createElement("span", "experience-world__scene-path"));
    scene.appendChild(createElement("span", "experience-world__scene-star"));
    layout.appendChild(scene);

    var challenge = createElement("section", "experience-world__challenge");
    var challengeTitle = createElement("h4", "", "Match each responsibility to its program");
    challengeTitle.id = "experience-challenge-title";
    challenge.setAttribute("aria-labelledby", challengeTitle.id);
    challenge.appendChild(challengeTitle);
    var instructions = createElement("p", "experience-world__instructions",
      "Choose the program connected to each responsibility, then check your matches.");
    challenge.appendChild(instructions);

    var form = createElement("div", "experience-world__matches");
    var selects = [];
    var completed = game.save.getProgress().completedChallengeIds.indexOf(challengeData.id) !== -1;

    matches.forEach(function (match, index) {
      var row = createElement("div", "experience-world__match-row");
      var label = createElement("label", "experience-world__match-label", match.label);
      var select = createElement("select", "experience-world__select");
      var prompt = createElement("option", "", "Choose a program");
      prompt.value = "";
      select.appendChild(prompt);
      options.forEach(function (option) {
        var choice = createElement("option", "", option.title);
        choice.value = option.id;
        select.appendChild(choice);
      });
      label.htmlFor = "experience-match-" + index;
      select.id = label.htmlFor;
      select.disabled = completed;
      row.appendChild(label);
      row.appendChild(select);
      form.appendChild(row);
      selects.push(select);
    });

    challenge.appendChild(form);
    var feedback = createElement("p", "experience-world__feedback", "");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    var actions = createElement("div", "experience-world__actions");
    var check = createElement("button", "button button--primary", "Check Matches");
    check.type = "button";
    var hint = createElement("button", "button button--secondary", "Hint");
    hint.type = "button";
    check.disabled = completed;
    hint.disabled = completed;
    actions.appendChild(check);
    actions.appendChild(hint);
    challenge.appendChild(actions);
    challenge.appendChild(feedback);
    if (completed) {
      feedback.textContent = "Challenge complete.";
    }
    layout.appendChild(challenge);

    check.addEventListener("click", function () {
      if (selects.some(function (select) { return !select.value; })) {
        feedback.textContent = "Choose a program for each responsibility first.";
        return;
      }

      var correct = selects.every(function (select, index) {
        return select.value === matches[index].entryId;
      });
      if (!correct) {
        feedback.textContent = "Not quite yet. Review the responsibilities and try again.";
        return;
      }

      selects.forEach(function (select) { select.disabled = true; });
      check.disabled = true;
      hint.disabled = true;
      feedback.textContent = game.save.completeChallenge(challengeData.id, 25)
        ? "Matches complete. Badge earned."
        : "Matches complete.";
      window.dispatchEvent(new CustomEvent("resume-game-progress"));
    });

    hint.addEventListener("click", function () {
      var index = selects.findIndex(function (select, matchIndex) {
        return select.value !== matches[matchIndex].entryId;
      });
      if (index === -1) {
        feedback.textContent = "All matches are selected. Check your matches.";
        return;
      }

      var option = options.find(function (item) { return item.id === matches[index].entryId; });
      selects[index].value = matches[index].entryId;
      feedback.textContent = "Hint: " + matches[index].label + " matches " + option.title + ".";
    });

    var discovery = createElement("section", "experience-world__discovery");
    discovery.setAttribute("aria-label", "Experience discoveries");
    discovery.appendChild(createElement("h4", "", "Discoveries"));

    experiences.forEach(function (entry) {
      var card = createElement("article", "experience-world__card");
      card.appendChild(createElement("h5", "", entry.title));
      if (entry.role) {
        card.appendChild(createElement("p", "experience-world__meta", entry.role));
      }
      if (entry.period) {
        card.appendChild(createElement("p", "experience-world__meta", entry.period));
      }
      if (entry.description) {
        card.appendChild(createElement("p", "experience-world__description", entry.description));
      }
      if (entry.details && entry.details.length) {
        var detailList = createElement("ul", "experience-world__details");
        entry.details.forEach(function (detail) {
          detailList.appendChild(createElement("li", "", detail));
        });
        card.appendChild(detailList);
      }
      if (entry.photos) {
        entry.photos.forEach(function (photo) {
          if (!photo.available) {
            var slot = createElement("figure", "experience-world__photo-slot");
            slot.appendChild(createElement("span", "", "Photo slot"));
            slot.appendChild(createElement("code", "", photo.src.split("/").pop()));
            card.appendChild(slot);
          }
        });
      }
      discovery.appendChild(card);
    });

    layout.appendChild(discovery);
    container.appendChild(layout);
  }

  game.experienceWorld = { render: render };
})();
