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

  function renderChallenge(container, challenge) {
    var categories = window.portfolioContent.skills;
    var categoryIds = categories.map(function (category) { return category.id; });
    if (!Array.isArray(challenge.matches) || challenge.matches.some(function (match) {
      return categoryIds.indexOf(match.categoryId) === -1;
    })) {
      throw new Error("Skills Galaxy challenge data is incomplete.");
    }

    var allSkills = [];
    categories.forEach(function (category) {
      category.items.forEach(function (item) {
        allSkills.push(item);
      });
    });

    var completed = game.save.getProgress().completedChallengeIds.indexOf(challenge.id) !== -1;
    var section = element("section", "skills-world__challenge");
    section.appendChild(element("h4", "", "Match a skill to each situation"));
    section.appendChild(element("p", "skills-world__instructions",
      "Choose a relevant skill for each situation, then check your matches."));
    var rows = element("div", "skills-world__matches");
    var selects = [];

    challenge.matches.forEach(function (match, index) {
      var row = element("div", "skills-world__match-row");
      var select = element("select", "skills-world__select");
      var label = element("label", "skills-world__match-label", match.situation);
      var prompt = element("option", "", "Choose a skill");
      prompt.value = "";
      select.appendChild(prompt);
      allSkills.forEach(function (skill) {
        var option = element("option", "", skill);
        option.value = skill;
        select.appendChild(option);
      });
      label.htmlFor = "skills-match-" + index;
      select.id = label.htmlFor;
      select.disabled = completed;
      row.appendChild(label);
      row.appendChild(select);
      rows.appendChild(row);
      selects.push(select);
    });

    var feedback = element("p", "skills-world__feedback", "");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    var actions = element("div", "skills-world__actions");
    var check = element("button", "button button--primary", "Check Matches");
    check.type = "button";
    var hint = element("button", "button button--secondary", "Hint");
    hint.type = "button";
    check.disabled = completed;
    hint.disabled = completed;
    actions.appendChild(check);
    actions.appendChild(hint);
    game.addShowAnswers(actions, feedback, function () {
      return challenge.matches.map(function (match) {
        return match.situation + " → " + match.item;
      }).join("\n");
    });

    if (completed) {
      feedback.textContent = "Challenge complete.";
    }
    check.addEventListener("click", function () {
      if (selects.some(function (select) { return !select.value; })) {
        feedback.textContent = "Choose a skill for each situation first.";
        return;
      }
      var correct = selects.every(function (select, index) {
        return select.value === challenge.matches[index].item;
      });
      if (!correct) {
        feedback.textContent = "Try another match.";
        return;
      }
      selects.forEach(function (select) { select.disabled = true; });
      check.disabled = true;
      hint.disabled = true;
      feedback.textContent = game.save.completeChallenge(challenge.id, 25)
        ? "Matches complete. Badge earned."
        : "Matches complete.";
      window.dispatchEvent(new CustomEvent("resume-game-progress"));
    });
    hint.addEventListener("click", function () {
      var index = selects.findIndex(function (select, matchIndex) {
        return select.value !== challenge.matches[matchIndex].item;
      });
      if (index === -1) {
        feedback.textContent = "All matches are selected. Check your answers.";
        return;
      }
      selects[index].value = challenge.matches[index].item;
      feedback.textContent = "Hint applied to one match.";
    });

    section.appendChild(rows);
    section.appendChild(actions);
    section.appendChild(feedback);
    container.appendChild(section);
  }

  function renderDiscoveries(container) {
    var categories = window.portfolioContent.skills;
    if (!Array.isArray(categories) || !categories.length) {
      throw new Error("Skills Galaxy data is incomplete.");
    }
    var list = element("div", "skills-world__discoveries");
    categories.forEach(function (category) {
      var card = element("article", "skills-world__card");
      card.appendChild(element("h4", "", category.label));
      var items = element("ul", "skills-world__items");
      category.items.forEach(function (item) {
        items.appendChild(element("li", "", item));
      });
      card.appendChild(items);
      list.appendChild(card);
    });
    game.addGallery(list, "skills-galaxy");
    container.appendChild(list);
  }

  function render(container, kind, challengeId) {
    container.replaceChildren();
    if (kind === "challenge") {
      var challenge = window.portfolioContent.resumeGame.challenges.find(function (item) {
        return item.id === challengeId;
      });
      if (!challenge || challenge.type !== "skill-match") {
        throw new Error("Skills Galaxy challenge data is missing.");
      }
      renderChallenge(container, challenge);
    } else {
      renderDiscoveries(container);
    }
  }

  game.skillsWorld = { render: render };
})();
