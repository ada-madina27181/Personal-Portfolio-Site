(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function create(config) {
    var player = {
      x: config.hub.playerStart.x,
      y: config.hub.playerStart.y,
      radius: 19,
      walkTime: 0
    };
    var currentWorldId = null;
    var camera = { x: 0, y: 0 };

    function currentWorld() {
      return config.worlds.find(function (item) { return item.id === currentWorldId; }) || null;
    }

    function currentMap() {
      if (!currentWorldId) {
        return config.hub;
      }
      var map = config.worldMaps.find(function (item) { return item.worldId === currentWorldId; });
      if (!map) {
        throw new Error("Resume game map is missing: " + currentWorldId);
      }
      return map;
    }

    function collidesAt(x, y) {
      var map = currentMap();
      if (x < player.radius || y < player.radius ||
        x > map.width - player.radius || y > map.height - player.radius) {
        return true;
      }

      return map.obstacles.some(function (obstacle) {
        var dx = x - obstacle.x;
        var dy = y - obstacle.y;
        var minimumDistance = player.radius + obstacle.radius;
        return dx * dx + dy * dy < minimumDistance * minimumDistance;
      });
    }

    function moveBy(x, y) {
      var moved = false;
      var nextX = player.x + x;
      var nextY = player.y + y;

      if (!collidesAt(nextX, player.y)) {
        player.x = nextX;
        moved = true;
      }
      if (!collidesAt(player.x, nextY)) {
        player.y = nextY;
        moved = true;
      }
      return moved;
    }

    function move(direction, seconds) {
      var length = Math.sqrt(direction.x * direction.x + direction.y * direction.y);
      if (!length) {
        return;
      }
      if (moveBy(
        direction.x / length * 220 * Math.min(seconds, 0.05),
        direction.y / length * 220 * Math.min(seconds, 0.05)
      )) {
        player.walkTime += seconds;
      }
    }

    function step(x, y) {
      var length = Math.sqrt(x * x + y * y);
      if (length && moveBy(x / length * 46, y / length * 46)) {
        player.walkTime += 1;
      }
    }

    function resetPlayer(map) {
      player.x = map.playerStart.x;
      player.y = map.playerStart.y;
      player.walkTime = 0;
      camera.x = 0;
      camera.y = 0;
    }

    function enterWorld(worldId) {
      var map = config.worldMaps.find(function (item) { return item.worldId === worldId; });
      if (!map || !config.worlds.some(function (item) { return item.id === worldId; })) {
        throw new Error("Cannot enter unknown resume game world: " + worldId);
      }
      currentWorldId = worldId;
      resetPlayer(map);
      return currentWorld();
    }

    function returnToHub() {
      var previousWorld = currentWorld();
      currentWorldId = null;
      resetPlayer(config.hub);
      return previousWorld;
    }

    function nearbyInteraction(progress) {
      var targets = [];
      var map = currentMap();

      if (!currentWorldId) {
        config.worlds.forEach(function (item) {
          targets.push({
            id: item.id,
            kind: "gate",
            worldId: item.id,
            label: item.title,
            x: item.gate.x,
            y: item.gate.y,
            radius: 82
          });
        });
      } else {
        (map.objects || []).forEach(function (item) {
          if (item.kind === "collectible" && progress &&
            progress.collectedItemIds.indexOf(item.itemId) !== -1) {
            return;
          }
          targets.push(item);
        });
      }

      var nearest = null;
      var nearestDistance = Infinity;
      targets.forEach(function (item) {
        var dx = player.x - item.x;
        var dy = player.y - item.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        var reach = item.radius || (item.kind === "gate" ? 82 : 64);
        if (distance <= reach && distance < nearestDistance) {
          nearest = item;
          nearestDistance = distance;
        }
      });
      return nearest;
    }

    function drawStar(context, x, y, radius, color, alpha) {
      context.save();
      context.globalAlpha = alpha;
      context.fillStyle = color;
      context.beginPath();
      for (var point = 0; point < 10; point += 1) {
        var angle = -Math.PI / 2 + point * Math.PI / 5;
        var distance = point % 2 ? radius * 0.43 : radius;
        var px = x + Math.cos(angle) * distance;
        var py = y + Math.sin(angle) * distance;
        if (point === 0) {
          context.moveTo(px, py);
        } else {
          context.lineTo(px, py);
        }
      }
      context.closePath();
      context.fill();
      context.restore();
    }

    function drawTree(context, x, y, scale, colors) {
      context.save();
      context.translate(x, y);
      context.fillStyle = colors.peach;
      context.fillRect(-4 * scale, 0, 8 * scale, 24 * scale);
      context.fillStyle = colors.accent;
      context.beginPath();
      context.arc(0, -8 * scale, 18 * scale, 0, Math.PI * 2);
      context.arc(-11 * scale, 0, 12 * scale, 0, Math.PI * 2);
      context.arc(11 * scale, 0, 12 * scale, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }

    function drawBuilding(context, x, y, width, height, colors, withRoof) {
      context.save();
      context.fillStyle = colors.card;
      context.strokeStyle = colors.path;
      context.lineWidth = 2;
      context.fillRect(x, y, width, height);
      context.strokeRect(x, y, width, height);
      if (withRoof) {
        context.fillStyle = colors.accent;
        context.beginPath();
        context.moveTo(x - 9, y);
        context.lineTo(x + width / 2, y - 25);
        context.lineTo(x + width + 9, y);
        context.closePath();
        context.fill();
      }
      context.fillStyle = colors.hub;
      for (var column = 0; column < 3; column += 1) {
        context.fillRect(x + 14 + column * (width - 28) / 3, y + 16, 16, 22);
      }
      context.fillStyle = colors.accent;
      context.fillRect(x + width / 2 - 9, y + height - 31, 18, 31);
      context.restore();
    }

    function drawPerson(context, x, y, colors, second) {
      context.save();
      context.fillStyle = second ? colors.accent : colors.peach;
      context.beginPath();
      context.arc(x, y - 14, 8, 0, Math.PI * 2);
      context.fill();
      context.fillRect(x - 7, y - 5, 14, 20);
      context.strokeStyle = colors.text;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(x - 4, y + 15);
      context.lineTo(x - 7, y + 23);
      context.moveTo(x + 4, y + 15);
      context.lineTo(x + 7, y + 23);
      context.stroke();
      context.restore();
    }

    function drawHub(context, colors, time, reducedMotion, progress, scale) {
      var map = config.hub;
      var background = context.createLinearGradient(0, 0, map.width, map.height);
      background.addColorStop(0, colors.page);
      background.addColorStop(1, colors.section);
      context.fillStyle = background;
      context.fillRect(0, 0, map.width, map.height);

      for (var index = 0; index < 38; index += 1) {
        var starX = 70 + (index * 197) % (config.hub.width - 140);
        var starY = 55 + (index * 131) % (config.hub.height - 110);
        var pulse = reducedMotion ? 0.48 : 0.3 + (Math.sin(time / 700 + index) + 1) * 0.16;
        drawStar(context, starX, starY, 4 + index % 4, colors.yellow, pulse);
      }

      context.save();
      context.lineCap = "round";
      context.strokeStyle = colors.path;
      context.lineWidth = 12;
      context.shadowColor = colors.glow;
      context.shadowBlur = 18;
      config.worlds.forEach(function (world, index) {
        var midX = (config.hub.playerStart.x + world.gate.x) / 2;
        var midY = (config.hub.playerStart.y + world.gate.y) / 2;
        var offset = index % 2 ? 22 : -22;
        context.beginPath();
        context.moveTo(config.hub.playerStart.x, config.hub.playerStart.y);
        context.quadraticCurveTo(midX + offset, midY - offset, world.gate.x, world.gate.y);
        context.stroke();
      });
      context.restore();

      config.hub.obstacles.forEach(function (obstacle, index) {
        drawTree(context, obstacle.x, obstacle.y, 0.8 + index % 2 * 0.15, colors);
      });

      context.save();
      context.fillStyle = colors.hub;
      context.strokeStyle = colors.accent;
      context.lineWidth = 4;
      context.shadowColor = colors.glow;
      context.shadowBlur = 22;
      context.beginPath();
      context.arc(config.hub.playerStart.x, config.hub.playerStart.y, 88, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.restore();

      config.worlds.forEach(function (world) {
        var explored = progress.exploredWorldIds.indexOf(world.id) !== -1;
        var pulse = reducedMotion ? 1 : 0.94 + Math.sin(time / 520) * 0.06;
        context.save();
        context.translate(world.gate.x, world.gate.y);
        context.scale(pulse, pulse);
        context.shadowColor = colors.glow;
        context.shadowBlur = world.id === currentWorldId ? 28 : 18;
        context.fillStyle = colors.gateFill;
        context.strokeStyle = explored ? colors.yellow : colors.accent;
        context.lineWidth = 5;
        context.beginPath();
        context.arc(0, 0, 48, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        context.shadowBlur = 0;
        context.fillStyle = colors.text;
        context.font = "italic 500 26px " + colors.displayFont;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(explored ? "✓" : world.title.charAt(0), 0, 1);
        // The hub is shrunk to fit small screens, so grow the labels to stay readable (12px at full size).
        var labelSize = Math.min(22, Math.max(12, 10 / scale));
        var lowerLabelY = -54 - (labelSize - 12) * 0.5;
        context.font = "500 " + labelSize + "px " + colors.font;
        var words = world.title.split(" ");
        var split = words.length > 2 ? 1 : Math.max(1, words.length - 1);
        context.fillText(words.slice(0, split).join(" "), 0, lowerLabelY - labelSize * 1.17);
        context.fillText(words.slice(split).join(" "), 0, lowerLabelY);
        context.restore();
      });
    }

    function drawWorldBackdrop(context, map, colors, time, reducedMotion) {
      var world = currentWorld();
      var background = context.createLinearGradient(0, 0, map.width, map.height);
      background.addColorStop(0, colors.page);
      background.addColorStop(1, colors.section);
      context.fillStyle = background;
      context.fillRect(0, 0, map.width, map.height);

      if (world.id === "helping-hands-island") {
        context.save();
        context.globalAlpha = 0.32;
        context.fillStyle = colors.accent;
        for (var wave = 0; wave < 6; wave += 1) {
          context.beginPath();
          context.ellipse(455, 350, 500 - wave * 28, 310 - wave * 20, 0, 0, Math.PI * 2);
          context.fill();
        }
        context.globalAlpha = 0.9;
        context.fillStyle = colors.section;
        context.beginPath();
        context.ellipse(465, 350, 410, 250, -0.08, 0, Math.PI * 2);
        context.fill();
        context.restore();
      } else if (world.id === "skills-galaxy") {
        context.save();
        context.fillStyle = colors.page;
        context.fillRect(0, 0, map.width, map.height);
        for (var star = 0; star < 95; star += 1) {
          var starX = (star * 137 + 41) % map.width;
          var starY = (star * 83 + 29) % map.height;
          var alpha = reducedMotion ? 0.62 : 0.35 + (Math.sin(time / 800 + star) + 1) * 0.24;
          drawStar(context, starX, starY, 2 + star % 4, colors.yellow, alpha);
        }
        context.strokeStyle = colors.path;
        context.globalAlpha = 0.7;
        context.lineWidth = 2;
        context.beginPath();
        context.ellipse(480, 345, 210, 115, -0.2, 0, Math.PI * 2);
        context.stroke();
        context.beginPath();
        context.ellipse(480, 345, 150, 78, 0.45, 0, Math.PI * 2);
        context.stroke();
        context.restore();
      } else {
        for (var i = 0; i < 30; i += 1) {
          var x = 35 + (i * 181) % (map.width - 70);
          var y = 30 + (i * 127) % (map.height - 60);
          drawStar(context, x, y, 3 + i % 3, colors.yellow,
            reducedMotion ? 0.24 : 0.14 + (Math.sin(time / 950 + i) + 1) * 0.1);
        }
      }

      context.save();
      context.strokeStyle = colors.path;
      context.lineWidth = 14;
      context.lineCap = "round";
      context.globalAlpha = 0.42;
      context.beginPath();
      context.moveTo(map.playerStart.x, map.playerStart.y);
      context.bezierCurveTo(300, 360, 315, 295, 455, 315);
      context.bezierCurveTo(600, 330, 655, 455, 755, 485);
      context.stroke();
      context.restore();
    }

    function drawWorldSet(context, map, colors, time, reducedMotion) {
      var world = currentWorld();

      if (world.id === "education-kingdom") {
        drawBuilding(context, 395, 180, 170, 125, colors, true);
        context.fillStyle = colors.text;
        context.font = "500 13px " + colors.font;
        context.textAlign = "center";
        context.fillText("ADA University", 480, 330);
        context.fillStyle = colors.card;
        context.fillRect(695, 390, 125, 70);
        context.strokeStyle = colors.path;
        context.strokeRect(695, 390, 125, 70);
        for (var book = 0; book < 5; book += 1) {
          context.fillStyle = book % 2 ? colors.accent : colors.peach;
          context.fillRect(705 + book * 21, 407, 15, 43);
        }
      } else if (world.id === "experience-world") {
        drawBuilding(context, 400, 185, 165, 115, colors, false);
        context.fillStyle = colors.accent;
        context.fillRect(427, 205, 110, 38);
        context.strokeStyle = colors.path;
        context.strokeRect(427, 205, 110, 38);
        for (var desk = 0; desk < 3; desk += 1) {
          context.fillStyle = colors.card;
          context.fillRect(670 + desk * 48, 405 + desk % 2 * 45, 34, 20);
          context.fillStyle = colors.peach;
          context.fillRect(675 + desk * 48, 425 + desk % 2 * 45, 4, 20);
        }
        drawPerson(context, 700, 500, colors, false);
        drawPerson(context, 755, 510, colors, true);
      } else if (world.id === "helping-hands-island") {
        drawBuilding(context, 400, 190, 160, 115, colors, true);
        context.fillStyle = colors.yellow;
        context.fillRect(685, 430, 120, 10);
        context.beginPath();
        context.moveTo(680, 430);
        context.lineTo(745, 385);
        context.lineTo(810, 430);
        context.closePath();
        context.fill();
        drawTree(context, 290, 430, 1.15, colors);
        drawPerson(context, 700, 490, colors, false);
        drawPerson(context, 770, 492, colors, true);
      } else if (world.id === "innovation-lab") {
        context.save();
        context.strokeStyle = colors.accent;
        context.globalAlpha = 0.55;
        context.lineWidth = 3;
        for (var circuit = 0; circuit < 7; circuit += 1) {
          var circuitY = 125 + circuit * 68;
          context.beginPath();
          context.moveTo(230, circuitY);
          context.lineTo(315, circuitY);
          context.lineTo(350, circuitY + 25);
          context.lineTo(395, circuitY + 25);
          context.stroke();
        }
        context.restore();
        context.fillStyle = colors.card;
        context.fillRect(685, 195, 115, 75);
        context.strokeStyle = colors.path;
        context.strokeRect(685, 195, 115, 75);
        context.fillStyle = colors.accent;
        context.fillRect(715, 214, 55, 35);
        drawPerson(context, 735, 350, colors, true);
      } else if (world.id === "skills-galaxy") {
        var planetX = reducedMotion ? 480 : 480 + Math.sin(time / 1800) * 12;
        context.save();
        context.shadowColor = colors.glow;
        context.shadowBlur = 28;
        context.fillStyle = colors.accent;
        context.beginPath();
        context.arc(planetX, 345, 42, 0, Math.PI * 2);
        context.fill();
        context.restore();
        context.fillStyle = colors.peach;
        context.beginPath();
        context.arc(325, 210, 16, 0, Math.PI * 2);
        context.arc(655, 460, 21, 0, Math.PI * 2);
        context.fill();
      }

      map.obstacles.forEach(function (obstacle, index) {
        drawTree(context, obstacle.x, obstacle.y, 0.72 + index % 2 * 0.12, colors);
      });
    }

    function drawObject(context, item, colors, time, isNearby, progress, scale) {
      if (item.kind === "collectible" && progress.collectedItemIds.indexOf(item.itemId) !== -1) {
        return;
      }

      context.save();
      context.translate(item.x, item.y);
      var pulse = isNearby || item.kind === "collectible" || item.kind === "gate"
        ? (time % 1000) / 1000
        : 0;
      var radius = isNearby ? 31 : 25;
      context.shadowColor = colors.glow;
      context.shadowBlur = isNearby ? 28 : 14;
      context.fillStyle = colors.gateFill;
      context.strokeStyle = item.kind === "collectible" ? colors.yellow : colors.accent;
      context.lineWidth = isNearby ? 4 : 2;
      context.beginPath();
      context.arc(0, 0, radius + pulse * 2, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.shadowBlur = 0;

      if (item.kind === "collectible") {
        drawStar(context, 0, 0, 15, colors.yellow, 1);
      } else if (item.kind === "exit") {
        context.fillStyle = colors.accent;
        context.fillRect(-8, -12, 16, 24);
        context.fillStyle = colors.text;
        context.beginPath();
        context.arc(3, 0, 1.5, 0, Math.PI * 2);
        context.fill();
      } else if (item.kind === "discovery") {
        context.fillStyle = colors.peach;
        context.fillRect(-12, -9, 24, 18);
        context.strokeStyle = colors.text;
        context.lineWidth = 1.5;
        context.beginPath();
        context.moveTo(-7, -3);
        context.lineTo(7, -3);
        context.moveTo(-7, 2);
        context.lineTo(5, 2);
        context.stroke();
      } else {
        context.fillStyle = colors.accent;
        context.beginPath();
        context.moveTo(0, -13);
        context.lineTo(12, 0);
        context.lineTo(0, 13);
        context.lineTo(-12, 0);
        context.closePath();
        context.fill();
        context.fillStyle = colors.text;
        context.beginPath();
        context.arc(0, 0, 3, 0, Math.PI * 2);
        context.fill();
      }

      context.fillStyle = colors.text;
      context.font = "500 " + 12 / scale + "px " + colors.font;
      context.textAlign = "center";
      context.textBaseline = "top";
      context.fillText(item.label, 0, radius + 7);
      context.restore();
    }

    function drawPlayer(context, colors, time, reducedMotion, scale) {
      var stride = reducedMotion ? 0 : Math.sin(player.walkTime * 13) * 4;
      var glow = reducedMotion ? 19 : 18 + Math.sin(time / 320) * 3;

      context.save();
      context.translate(player.x, player.y);
      context.scale(1 / scale, 1 / scale);
      context.shadowColor = colors.glow;
      context.shadowBlur = glow;
      context.fillStyle = colors.player;
      context.beginPath();
      context.ellipse(-6, 12 + stride, 4, 7, -0.2, 0, Math.PI * 2);
      context.ellipse(6, 12 - stride, 4, 7, 0.2, 0, Math.PI * 2);
      context.fill();
      context.beginPath();
      context.arc(0, -3, 14, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
      context.fillStyle = colors.face;
      context.beginPath();
      context.arc(-4, -5, 1.8, 0, Math.PI * 2);
      context.arc(4, -5, 1.8, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }

    function draw(context, viewWidth, viewHeight, colors, time, reducedMotion, progress) {
      var map = currentMap();
      var fitToView = map.fitToView === true;
      var scale = fitToView
        ? Math.min(1, (viewWidth - 28) / map.width, (viewHeight - 28) / map.height)
        : 1;
      var targetCamera = fitToView ? { x: 0, y: 0 } : getCamera(viewWidth, viewHeight);
      var offsetX = fitToView ? (viewWidth - map.width * scale) / 2 : 0;
      var offsetY = fitToView ? (viewHeight - map.height * scale) / 2 : 0;

      if (reducedMotion) {
        camera.x = targetCamera.x;
        camera.y = targetCamera.y;
      } else {
        camera.x += (targetCamera.x - camera.x) * 0.16;
        camera.y += (targetCamera.y - camera.y) * 0.16;
      }

      context.clearRect(0, 0, viewWidth, viewHeight);
      context.save();
      context.translate(offsetX, offsetY);
      context.scale(scale, scale);
      context.translate(-camera.x, -camera.y);

      if (!currentWorldId) {
        drawHub(context, colors, time, reducedMotion, progress, scale);
      } else {
        drawWorldBackdrop(context, map, colors, time, reducedMotion);
        drawWorldSet(context, map, colors, time, reducedMotion);
        var target = nearbyInteraction(progress);
        (map.objects || []).forEach(function (item) {
          drawObject(context, item, colors, time, target && target.id === item.id, progress, scale);
        });
      }

      drawPlayer(context, colors, time, reducedMotion, scale);
      context.restore();
    }

    function getCamera(viewWidth, viewHeight) {
      var map = currentMap();
      return {
        x: Math.max(0, Math.min(map.width - viewWidth, player.x - viewWidth / 2)),
        y: Math.max(0, Math.min(map.height - viewHeight, player.y - viewHeight / 2))
      };
    }

    game.world = {
      player: player,
      move: move,
      step: step,
      enterWorld: enterWorld,
      returnToHub: returnToHub,
      reset: function () { returnToHub(); },
      getCurrentWorld: currentWorld,
      getCurrentWorldId: function () { return currentWorldId; },
      getNearbyInteraction: nearbyInteraction,
      getCamera: getCamera,
      draw: draw
    };
  }

  game.world = { create: create };
})();
