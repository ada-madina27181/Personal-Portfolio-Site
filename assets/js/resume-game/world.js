(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function create(config) {
    var map = config.hub;
    var player = {
      x: map.playerStart.x,
      y: map.playerStart.y,
      radius: 19,
      walkTime: 0
    };

    function collidesAt(x, y) {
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

      var distance = 220 * Math.min(seconds, 0.05);
      var moved = moveBy(direction.x / length * distance, direction.y / length * distance);
      if (moved) {
        player.walkTime += seconds;
      }
    }

    function step(x, y) {
      var length = Math.sqrt(x * x + y * y);
      if (!length) {
        return;
      }
      if (moveBy(x / length * 46, y / length * 46)) {
        player.walkTime += 1;
      }
    }

    function reset() {
      player.x = map.playerStart.x;
      player.y = map.playerStart.y;
      player.walkTime = 0;
    }

    function nearbyWorld() {
      var nearest = null;
      var nearestDistance = Infinity;

      config.worlds.forEach(function (world) {
        var dx = player.x - world.gate.x;
        var dy = player.y - world.gate.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < nearestDistance) {
          nearest = world;
          nearestDistance = distance;
        }
      });

      return nearestDistance <= 104 ? nearest : null;
    }

    function getCamera(viewWidth, viewHeight) {
      return {
        x: Math.max(0, Math.min(map.width - viewWidth, player.x - viewWidth / 2)),
        y: Math.max(0, Math.min(map.height - viewHeight, player.y - viewHeight / 2))
      };
    }

    function star(context, x, y, radius, color, alpha) {
      context.save();
      context.globalAlpha = alpha;
      context.fillStyle = color;
      context.beginPath();
      context.moveTo(x, y - radius);
      context.lineTo(x + radius * 0.32, y - radius * 0.32);
      context.lineTo(x + radius, y);
      context.lineTo(x + radius * 0.32, y + radius * 0.32);
      context.lineTo(x, y + radius);
      context.lineTo(x - radius * 0.32, y + radius * 0.32);
      context.lineTo(x - radius, y);
      context.lineTo(x - radius * 0.32, y - radius * 0.32);
      context.closePath();
      context.fill();
      context.restore();
    }

    function drawScenery(context, colors, time, reducedMotion) {
      for (var index = 0; index < 38; index += 1) {
        var x = 70 + (index * 197) % (map.width - 140);
        var y = 55 + (index * 131) % (map.height - 110);
        var pulse = reducedMotion ? 0.48 : 0.3 + (Math.sin(time / 700 + index) + 1) * 0.16;
        star(context, x, y, 4 + index % 4, colors.yellow, pulse);
      }

      map.obstacles.forEach(function (obstacle, index) {
        context.save();
        context.fillStyle = index % 2 ? colors.peach : colors.accent;
        context.globalAlpha = 0.8;
        context.beginPath();
        context.ellipse(
          obstacle.x,
          obstacle.y,
          obstacle.radius * 1.24,
          obstacle.radius * 0.72,
          index * 0.38,
          0,
          Math.PI * 2
        );
        context.fill();
        context.globalAlpha = 0.42;
        context.fillStyle = colors.yellow;
        context.beginPath();
        context.arc(obstacle.x - 8, obstacle.y - 7, obstacle.radius * 0.27, 0, Math.PI * 2);
        context.fill();
        context.restore();
      });

      for (var cloudIndex = 0; cloudIndex < 4; cloudIndex += 1) {
        var cloudX = 80 + cloudIndex * 155;
        var cloudY = 45 + (cloudIndex % 2) * 45;
        var drift = reducedMotion ? 0 : Math.sin(time / 1800 + cloudIndex) * 5;
        context.save();
        context.globalAlpha = 0.42;
        context.fillStyle = colors.page;
        context.beginPath();
        context.arc(cloudX + drift, cloudY, 15, 0, Math.PI * 2);
        context.arc(cloudX + 18 + drift, cloudY - 5, 20, 0, Math.PI * 2);
        context.arc(cloudX + 39 + drift, cloudY, 14, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    function drawPaths(context, colors) {
      context.save();
      context.lineCap = "round";
      context.strokeStyle = colors.path;
      context.lineWidth = 12;
      context.shadowColor = colors.glow;
      context.shadowBlur = 18;

      config.worlds.forEach(function (world, index) {
        var centerX = map.playerStart.x;
        var centerY = map.playerStart.y;
        var midX = (centerX + world.gate.x) / 2;
        var midY = (centerY + world.gate.y) / 2;
        var offset = index % 2 ? 22 : -22;
        context.beginPath();
        context.moveTo(centerX, centerY);
        context.quadraticCurveTo(midX + offset, midY - offset, world.gate.x, world.gate.y);
        context.stroke();
      });

      context.restore();
    }

    function drawGate(context, world, colors, time, reducedMotion, scale) {
      var gate = world.gate;
      var nearby = nearbyWorld() && nearbyWorld().id === world.id;
      var pulse = reducedMotion ? 1 : 0.92 + Math.sin(time / 500) * 0.06;

      context.save();
      context.translate(gate.x, gate.y);
      context.scale(pulse, pulse);
      context.shadowColor = colors.glow;
      context.shadowBlur = nearby ? 32 : 20;
      context.fillStyle = colors.gateFill;
      context.strokeStyle = colors.accent;
      context.lineWidth = nearby ? 8 : 5;
      context.beginPath();
      context.arc(0, 0, 51, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.shadowBlur = 0;
      context.strokeStyle = colors.path;
      context.lineWidth = 2;
      context.beginPath();
      context.arc(0, 0, 39, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = colors.text;
      context.font = "700 " + 14 / scale + "px sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(world.title.charAt(0), 0, 1);
      context.font = "600 " + 12 / scale + "px sans-serif";
      var words = world.title.split(" ");
      var split = words.length > 2 ? 1 : Math.max(1, words.length - 1);
      var labelAbove = gate.y < map.playerStart.y;
      context.fillText(words.slice(0, split).join(" "), 0, labelAbove ? -78 : 68);
      context.fillText(words.slice(split).join(" "), 0, labelAbove ? -64 : 82);
      context.restore();
    }

    function drawPlayer(context, colors, time, reducedMotion, scale) {
      var stride = reducedMotion ? 0 : Math.sin(player.walkTime * 13) * 4;
      var idleGlow = reducedMotion ? 19 : 18 + Math.sin(time / 320) * 3;

      context.save();
      context.translate(player.x, player.y);
      context.scale(1 / scale, 1 / scale);
      context.shadowColor = colors.glow;
      context.shadowBlur = idleGlow;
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

    function draw(context, viewWidth, viewHeight, colors, time, reducedMotion) {
      var scale = map.fitToView
        ? Math.min(1, (viewWidth - 28) / map.width, (viewHeight - 28) / map.height)
        : 1;
      var camera = map.fitToView
        ? { x: 0, y: 0 }
        : getCamera(viewWidth, viewHeight);
      var offsetX = map.fitToView ? (viewWidth - map.width * scale) / 2 : 0;
      var offsetY = map.fitToView ? (viewHeight - map.height * scale) / 2 : 0;
      var background = context.createLinearGradient(0, 0, viewWidth, viewHeight);
      background.addColorStop(0, colors.page);
      background.addColorStop(1, colors.section);
      context.fillStyle = background;
      context.fillRect(0, 0, viewWidth, viewHeight);

      context.save();
      context.translate(offsetX, offsetY);
      context.scale(scale, scale);
      context.translate(-camera.x, -camera.y);
      drawScenery(context, colors, time, reducedMotion);
      drawPaths(context, colors);

      context.save();
      context.fillStyle = colors.hub;
      context.strokeStyle = colors.accent;
      context.lineWidth = 4;
      context.shadowColor = colors.glow;
      context.shadowBlur = 22;
      context.beginPath();
      context.arc(map.playerStart.x, map.playerStart.y, 88, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.restore();

      config.worlds.forEach(function (world) {
        drawGate(context, world, colors, time, reducedMotion, scale);
      });
      drawPlayer(context, colors, time, reducedMotion, scale);
      context.restore();
    }

    return {
      player: player,
      move: move,
      step: step,
      reset: reset,
      nearbyWorld: nearbyWorld,
      getCamera: getCamera,
      draw: draw
    };
  }

  game.world = { create: create };
})();
