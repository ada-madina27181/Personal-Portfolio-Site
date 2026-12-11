(function () {
  "use strict";

  var game = window.resumeGame = window.resumeGame || {};

  function create(canvas, joystick, thumb, options) {
    var keys = Object.create(null);
    var touchVector = { x: 0, y: 0 };
    var activePointer = null;
    var maxTravel = 34;
    var nextStepTime = 0;
    var motionPreference = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    function isReducedMotion() {
      return motionPreference && motionPreference.matches;
    }

    function isGameActive() {
      return options.isGameActive();
    }

    function clear() {
      keys = Object.create(null);
      touchVector = { x: 0, y: 0 };
      activePointer = null;
      if (thumb) {
        thumb.style.transform = "translate(-50%, -50%)";
      }
    }

    function step(x, y) {
      if (x || y) {
        options.onStep(x, y);
      }
    }

    function directionForKey(key) {
      if (key === "arrowup" || key === "w") {
        return { x: 0, y: -1 };
      }
      if (key === "arrowdown" || key === "s") {
        return { x: 0, y: 1 };
      }
      if (key === "arrowleft" || key === "a") {
        return { x: -1, y: 0 };
      }
      if (key === "arrowright" || key === "d") {
        return { x: 1, y: 0 };
      }
      return null;
    }

    function handleCanvasKeyDown(event) {
      if (!isGameActive()) {
        return;
      }

      var key = event.key.toLowerCase();
      var direction = directionForKey(key);

      if (direction) {
        event.preventDefault();
        if (isReducedMotion()) {
          if (!event.repeat) {
            step(direction.x, direction.y);
          }
        } else {
          keys[key] = true;
        }
        return;
      }

      if (key === " " || key === "spacebar" || key === "e") {
        event.preventDefault();
        if (!event.repeat) {
          options.onInteract();
        }
      } else if (key === "escape") {
        event.preventDefault();
        options.onPause();
      }
    }

    function handleKeyUp(event) {
      var key = event.key.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(keys, key)) {
        delete keys[key];
      }
    }

    function applyJoystickPosition(event) {
      if (activePointer !== event.pointerId || !joystick) {
        return;
      }

      var bounds = joystick.getBoundingClientRect();
      var centerX = bounds.left + bounds.width / 2;
      var centerY = bounds.top + bounds.height / 2;
      var deltaX = event.clientX - centerX;
      var deltaY = event.clientY - centerY;
      var distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      var scale = distance > maxTravel ? maxTravel / distance : 1;
      var x = deltaX * scale;
      var y = deltaY * scale;

      touchVector.x = Math.abs(x) < 7 ? 0 : x / maxTravel;
      touchVector.y = Math.abs(y) < 7 ? 0 : y / maxTravel;

      if (thumb) {
        thumb.style.transform = "translate(calc(-50% + " + x + "px), calc(-50% + " + y + "px))";
      }

      if (isReducedMotion() && Date.now() >= nextStepTime) {
        step(Math.sign(touchVector.x), Math.sign(touchVector.y));
        nextStepTime = Date.now() + 180;
      }
    }

    function handlePointerDown(event) {
      if (event.button !== undefined && event.button !== 0) {
        return;
      }
      activePointer = event.pointerId;
      nextStepTime = 0;
      joystick.setPointerCapture(event.pointerId);
      applyJoystickPosition(event);
    }

    function handlePointerEnd(event) {
      if (activePointer !== event.pointerId) {
        return;
      }
      activePointer = null;
      touchVector = { x: 0, y: 0 };
      if (thumb) {
        thumb.style.transform = "translate(-50%, -50%)";
      }
    }

    function getDirection() {
      if (isReducedMotion()) {
        return { x: 0, y: 0 };
      }

      var x = touchVector.x;
      var y = touchVector.y;
      if (keys.arrowleft || keys.a) {
        x -= 1;
      }
      if (keys.arrowright || keys.d) {
        x += 1;
      }
      if (keys.arrowup || keys.w) {
        y -= 1;
      }
      if (keys.arrowdown || keys.s) {
        y += 1;
      }

      var length = Math.sqrt(x * x + y * y);
      return length > 1 ? { x: x / length, y: y / length } : { x: x, y: y };
    }

    canvas.addEventListener("keydown", handleCanvasKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", clear);

    if (joystick) {
      joystick.addEventListener("pointerdown", handlePointerDown);
      joystick.addEventListener("pointermove", applyJoystickPosition);
      joystick.addEventListener("pointerup", handlePointerEnd);
      joystick.addEventListener("pointercancel", handlePointerEnd);
      joystick.addEventListener("lostpointercapture", handlePointerEnd);
    }

    canvas.addEventListener("pointerdown", function () {
      if (canvas.focus) {
        canvas.focus({ preventScroll: true });
      }
    });

    game.input = {
      clear: clear,
      getDirection: getDirection
    };
  }

  game.input = { create: create };
})();
