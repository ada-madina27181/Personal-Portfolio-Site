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
    var entries = window.portfolioContent.volunteering;
    var challengeData = window.portfolioContent.resumeGame.challenges.find(function (item) {
      return item.id === "volunteering-community-mission";
    });

    if (!Array.isArray(entries) || !challengeData || !Array.isArray(challengeData.matches)) {
      throw new Error("Helping Hands Island data is incomplete.");
    }

    var entriesById = {};
    entries.forEach(function (entry) {
      entriesById[entry.id] = entry;
    });

    var options = entries.map(function (entry) {
      return { id: entry.id, title: entry.title };
    });
    var matches = challengeData.matches.map(function (match) {
      var entry = entriesById[match.entryId];
      if (!entry || typeof entry[match.field] !== "string") {
        throw new Error("Helping Hands Island match data references a missing role.");
      }
      var label = entry[match.field];
      if (match.statusField) {
        if (typeof entry[match.statusField] !== "string") {
          throw new Error("Helping Hands Island match data references a missing status.");
        }
        label += " — " + entry[match.statusField];
      }
      return { entryId: match.entryId, label: label };
    });

    container.replaceChildren();

    var layout = createElement("div", "volunteering-world");
    var scene = createElement("div", "volunteering-world__scene");
    scene.setAttribute("aria-hidden", "true");
    scene.appendChild(createElement("span", "volunteering-world__sun"));
    scene.appendChild(createElement("span", "volunteering-world__center"));
    scene.appendChild(createElement("span", "volunteering-world__event-area"));
    scene.appendChild(createElement("span", "volunteering-world__palm"));
    scene.appendChild(createElement("span", "volunteering-world__character volunteering-world__character--one"));
    scene.appendChild(createElement("span", "volunteering-world__character volunteering-world__character--two"));
    if (mode === "challenge") {
      layout.appendChild(scene);
    }

    var challenge = createElement("section", "volunteering-world__challenge");
    var challengeTitle = createElement("h4", "", "Community mission: Match each listed role and status to its activity");
    challengeTitle.id = "volunteering-challenge-title";
    challenge.setAttribute("aria-labelledby", challengeTitle.id);
    challenge.appendChild(challengeTitle);
    challenge.appendChild(createElement("p", "volunteering-world__instructions",
      "Choose the activity for each listed role and status, then check your matches."));

    var completed = game.save.getProgress().completedChallengeIds.indexOf(challengeData.id) !== -1;
    var form = createElement("div", "volunteering-world__matches");
    var selects = [];

    matches.forEach(function (match, index) {
      var row = createElement("div", "volunteering-world__match-row");
      var label = createElement("label", "volunteering-world__match-label", match.label);
      var select = createElement("select", "volunteering-world__select");
      var prompt = createElement("option", "", "Choose an activity");
      prompt.value = "";
      select.appendChild(prompt);
      options.forEach(function (option) {
        var choice = createElement("option", "", option.title);
        choice.value = option.id;
        select.appendChild(choice);
      });
      label.htmlFor = "volunteering-match-" + index;
      select.id = label.htmlFor;
      select.disabled = completed;
      row.appendChild(label);
      row.appendChild(select);
      form.appendChild(row);
      selects.push(select);
    });

    challenge.appendChild(form);
    var feedback = createElement("p", "volunteering-world__feedback", "");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    var actions = createElement("div", "volunteering-world__actions");
    var check = createElement("button", "button button--primary", "Check Matches");
    check.type = "button";
    check.disabled = completed;
    var hint = createElement("button", "button button--secondary", "Hint");
    hint.type = "button";
    hint.disabled = completed;
    actions.appendChild(check);
    actions.appendChild(hint);
    game.addShowAnswers(actions, feedback, function () {
      return matches.map(function (match) {
        return match.label + " → " + entriesById[match.entryId].title;
      }).join("\n");
    });
    challenge.appendChild(actions);
    challenge.appendChild(feedback);
    if (completed) {
      feedback.textContent = "Challenge complete.";
    }
    if (mode === "challenge") {
      layout.appendChild(challenge);
    }

    check.addEventListener("click", function () {
      if (selects.some(function (select) { return !select.value; })) {
        feedback.textContent = "Choose an activity for each role first.";
        return;
      }

      var correct = selects.every(function (select, index) {
        return select.value === matches[index].entryId;
      });
      if (!correct) {
        feedback.textContent = "Not quite yet. Review the roles and try again.";
        return;
      }

      selects.forEach(function (select) { select.disabled = true; });
      check.disabled = true;
      hint.disabled = true;
      feedback.textContent = game.save.completeChallenge(challengeData.id, 25)
        ? "Mission complete. Badge earned."
        : "Mission complete.";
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

    var discovery = createElement("section", "volunteering-world__discovery");
    discovery.setAttribute("aria-label", "Volunteering discoveries");
    discovery.appendChild(createElement("h4", "", "Discoveries"));

    entries.forEach(function (entry) {
      var card = createElement("article", "volunteering-world__card");
      card.appendChild(createElement("h5", "", entry.title));
      if (entry.role) {
        card.appendChild(createElement("p", "volunteering-world__meta", entry.role));
      }
      if (entry.status) {
        card.appendChild(createElement("p", "volunteering-world__status", entry.status));
      }
      if (entry.description) {
        card.appendChild(createElement("p", "volunteering-world__description", entry.description));
      }
      discovery.appendChild(card);
    });
    game.addGallery(discovery, "helping-hands-island");

    if (mode === "discovery") {
      layout.appendChild(discovery);
    }
    container.appendChild(layout);
  }

  game.volunteeringWorld = { render: render };
})();
