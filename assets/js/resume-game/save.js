(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};
  var config = window.portfolioContent && window.portfolioContent.resumeGame;
  var storageKey = "madina-portfolio-resume-game-v1";
  var statusHandler = function () {};
  var statusMessage = "";
  var storageAvailable = true;
  var progress = createEmptyProgress();

  if (!config) {
    throw new Error("Resume game data is missing.");
  }

  function createEmptyProgress() {
    return {
      schemaVersion: 1,
      exploredWorldIds: [],
      completedChallengeIds: [],
      collectedItemIds: [],
      xp: 0,
      badgeIds: []
    };
  }

  function uniqueAllowedIds(values, allowedIds) {
    var result = [];

    if (!Array.isArray(values)) {
      return result;
    }

    values.forEach(function (value) {
      if (typeof value === "string" && allowedIds.indexOf(value) !== -1 && result.indexOf(value) === -1) {
        result.push(value);
      }
    });

    return result;
  }

  function normalizeProgress(value) {
    var next = createEmptyProgress();
    var worldIds = config.worlds.map(function (world) { return world.id; });
    var challengeIds = config.challenges.map(function (challenge) { return challenge.id; });
    var itemIds = config.collectibles.map(function (item) { return item.id; });
    var badgeIds = config.worlds.map(function (world) { return world.badgeId; });

    if (!value || typeof value !== "object") {
      return next;
    }

    next.exploredWorldIds = uniqueAllowedIds(value.exploredWorldIds, worldIds);
    next.completedChallengeIds = uniqueAllowedIds(value.completedChallengeIds, challengeIds);
    next.collectedItemIds = uniqueAllowedIds(value.collectedItemIds, itemIds);
    next.badgeIds = uniqueAllowedIds(value.badgeIds, badgeIds);

    if (typeof value.xp === "number" && Number.isFinite(value.xp) && value.xp > 0) {
      next.xp = Math.floor(value.xp);
    }

    return next;
  }

  function copyProgress() {
    return {
      schemaVersion: progress.schemaVersion,
      exploredWorldIds: progress.exploredWorldIds.slice(),
      completedChallengeIds: progress.completedChallengeIds.slice(),
      collectedItemIds: progress.collectedItemIds.slice(),
      xp: progress.xp,
      badgeIds: progress.badgeIds.slice()
    };
  }

  function hasSavedProgress() {
    return progress.exploredWorldIds.length > 0 ||
      progress.completedChallengeIds.length > 0 ||
      progress.collectedItemIds.length > 0 ||
      progress.badgeIds.length > 0 ||
      progress.xp > 0;
  }

  function report(message) {
    statusMessage = message;
    statusHandler(message);
  }

  function persist() {
    if (!storageAvailable) {
      return false;
    }

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(copyProgress()));
      return true;
    } catch (error) {
      storageAvailable = false;
      report("Progress will not be remembered in this browser.");
      return false;
    }
  }

  function load() {
    try {
      var saved = window.localStorage.getItem(storageKey);

      if (!saved) {
        progress = createEmptyProgress();
        return;
      }

      progress = normalizeProgress(JSON.parse(saved));
    } catch (error) {
      storageAvailable = false;
      progress = createEmptyProgress();
      report("Saved progress is unavailable. This journey will continue in memory.");
    }
  }

  function addId(key, id, allowedIds) {
    if (typeof id !== "string" || allowedIds.indexOf(id) === -1 || progress[key].indexOf(id) !== -1) {
      return false;
    }

    progress[key].push(id);
    persist();
    return true;
  }

  function exploreWorld(worldId) {
    return addId(
      "exploredWorldIds",
      worldId,
      config.worlds.map(function (item) { return item.id; })
    );
  }

  function completeChallenge(challengeId, xpValue) {
    var challenge = config.challenges.find(function (item) { return item.id === challengeId; });

    if (!challenge || progress.completedChallengeIds.indexOf(challengeId) !== -1) {
      return false;
    }

    progress.completedChallengeIds.push(challengeId);
    if (typeof xpValue === "number" && Number.isFinite(xpValue) && xpValue > 0) {
      progress.xp += Math.floor(xpValue);
    }

    var world = config.worlds.find(function (item) { return item.id === challenge.worldId; });
    if (world && world.challengeIds.every(function (id) {
      return progress.completedChallengeIds.indexOf(id) !== -1;
    }) && progress.badgeIds.indexOf(world.badgeId) === -1) {
      progress.badgeIds.push(world.badgeId);
    }

    persist();
    return true;
  }

  function collectItem(itemId, xpValue) {
    var allowedIds = config.collectibles.map(function (item) { return item.id; });
    if (typeof itemId !== "string" || allowedIds.indexOf(itemId) === -1 ||
      progress.collectedItemIds.indexOf(itemId) !== -1) {
      return false;
    }

    progress.collectedItemIds.push(itemId);
    if (typeof xpValue === "number" && Number.isFinite(xpValue) && xpValue > 0) {
      progress.xp += Math.floor(xpValue);
    }
    persist();
    return true;
  }

  // A world is unlocked when the world before it has its badge (all its challenges done).
  function isWorldUnlocked(worldId) {
    var index = config.worlds.findIndex(function (item) { return item.id === worldId; });
    return index < 1 || progress.badgeIds.indexOf(config.worlds[index - 1].badgeId) !== -1;
  }

  function reset() {
    progress = createEmptyProgress();
    try {
      window.localStorage.removeItem(storageKey);
      storageAvailable = true;
      report("");
    } catch (error) {
      storageAvailable = false;
      report("Progress was reset for this visit but cannot be cleared from browser storage.");
    }
  }

  load();

  game.save = {
    getProgress: copyProgress,
    hasProgress: hasSavedProgress,
    isStorageAvailable: function () { return storageAvailable; },
    setStatusHandler: function (handler) {
      statusHandler = typeof handler === "function" ? handler : function () {};
      if (statusMessage) {
        statusHandler(statusMessage);
      }
    },
    exploreWorld: exploreWorld,
    isWorldUnlocked: isWorldUnlocked,
    completeChallenge: completeChallenge,
    collectItem: collectItem,
    reset: reset
  };
})();
