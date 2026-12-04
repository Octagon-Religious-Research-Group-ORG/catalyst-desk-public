/* C.A.T.A.L.Y.S.T. for ORG: the build window.
   Draws the octagonal iris (closed at rest, open during a build) and lets a reader switch between the two.
   Without this script the page still says everything: the iris shows at rest and both lists of powers are there. */
(function () {
  "use strict";
  var win = document.querySelector(".window");
  if (!win) return;
  var svg = win.querySelector(".iris");
  var blades = svg.querySelector(".iris__blades");
  var hole = svg.querySelector(".iris__hole");
  var light = svg.querySelector(".iris__light");
  var status = win.querySelector(".window__status");
  var group = win.querySelector(".switch");
  var buttons = group.querySelectorAll("button");
  var NS = "http://www.w3.org/2000/svg";
  var C = 120, R = 100;
  var HUES = ["#b49bff", "#7fa2ff", "#66d6ff", "#5ee6c4", "#9be37a", "#f5d66b", "#ffa66b", "#ff8fc0"];
  var TEXT = {
    rest: "At rest. The latest inventory reads “✅ No build powers: the bot is at rest.”",
    build: "Build window open. A person has lent these powers for one build, and takes them back when it ends."
  };
  var motion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  // Asked each time, so a reader who changes the setting while the page is open is heard at once.
  function reduced() { return !!(motion && motion.matches); }

  function pt(r, deg) {
    var a = deg * Math.PI / 180;
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
  }

  // The page carries the resting picture already (for readers without this script); reuse its lines.
  var lines = Array.prototype.slice.call(blades.querySelectorAll("line"));
  for (var k = lines.length; k < 8; k++) {
    var l = document.createElementNS(NS, "line");
    l.setAttribute("stroke", HUES[k]);
    blades.appendChild(l);
    lines.push(l);
  }

  // t = 0 is at rest (a small, turned opening), t = 1 is a build (wide open and lit).
  function draw(t) {
    var r = 14 + 58 * t, turn = 64 * (1 - t), d = "";
    for (var k = 0; k < 8; k++) {
      var o = pt(R, -90 + 45 * k), i = pt(r, -90 + 45 * k + turn);
      lines[k].setAttribute("x1", o[0].toFixed(2));
      lines[k].setAttribute("y1", o[1].toFixed(2));
      lines[k].setAttribute("x2", i[0].toFixed(2));
      lines[k].setAttribute("y2", i[1].toFixed(2));
      lines[k].setAttribute("stroke-opacity", (0.45 + 0.55 * t).toFixed(2));
      d += (k ? "L" : "M") + i[0].toFixed(2) + " " + i[1].toFixed(2);
    }
    hole.setAttribute("d", d + "Z");
    light.setAttribute("opacity", (0.12 + 0.88 * t).toFixed(2));
  }

  var current = 0, frame = 0;
  function go(to) {
    cancelAnimationFrame(frame);
    if (reduced()) { current = to; draw(to); return; }
    var from = current, start = performance.now(), dur = 900;
    function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      current = from + (to - from) * e;
      draw(current);
      if (p < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  function set(state) {
    win.setAttribute("data-state", state);
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute("aria-pressed", buttons[b].getAttribute("data-to") === state ? "true" : "false");
    }
    status.textContent = TEXT[state];
    go(state === "build" ? 1 : 0);
  }

  for (var b = 0; b < buttons.length; b++) {
    buttons[b].addEventListener("click", function () { set(this.getAttribute("data-to")); });
  }
  draw(0);
  group.hidden = false;
})();
