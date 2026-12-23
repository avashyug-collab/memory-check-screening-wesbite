// The clock-drawing test.
//
// The person draws on a <canvas>. Every line they draw is a "stroke":
// the list of points their finger passed through, each with the time it got there.
// We keep the strokes so we can:
//   - redraw the picture (for Undo),
//   - replay the drawing at the end,
//   - send everything to the server for research.
//
// Points are stored from 0 to 1 instead of pixels, so a drawing made on a
// phone and one made on a big tablet can be compared.

const clock = {
  phase: "face",     // "face" while drawing the clock, "hands" while drawing the hands
  strokes: [],       // every finished stroke: { phase, points: [[x, y, t], ...] }
  current: null,     // the stroke being drawn right now
  startTime: 0,      // when the drawing screen opened (in ms)
  handsStartTime: 0, // when they pressed "Next: draw the hands"
  undoCount: 0,
  restartCount: 0,
  summary: null      // the measures worked out at the end
};

const canvas = document.getElementById("clock-canvas");
const ctx = canvas.getContext("2d");
const instruction = document.getElementById("clock-instruction");
const nextBtn = document.getElementById("clock-next");

const LINE_COLOUR = "#1d2433";
const LINE_WIDTH = 4;

// ---------- Small helpers ----------

// Time since the drawing started, in milliseconds.
function now() {
  return Math.round(performance.now() - clock.startTime);
}

// Makes the canvas sharp on high-resolution screens and the right size.
function sizeCanvas(c) {
  const size = c.getBoundingClientRect().width;
  const ratio = window.devicePixelRatio || 1;
  c.width = size * ratio;
  c.height = size * ratio;
  const context = c.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.lineWidth = LINE_WIDTH;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = LINE_COLOUR;
  return size;
}

// Draws one stroke. "upTo" is optional: only points before that time are drawn (used by the replay).
function drawStroke(context, size, stroke, upTo) {
  const pts = stroke.points.filter(function (p) {
    return upTo === undefined || p[2] <= upTo;
  });
  if (pts.length === 0) return;

  context.beginPath();
  context.moveTo(pts[0][0] * size, pts[0][1] * size);
  pts.forEach(function (p) {
    context.lineTo(p[0] * size, p[1] * size);
  });
  // A single tap would draw nothing, so draw a tiny line to show a dot.
  if (pts.length === 1) context.lineTo(pts[0][0] * size + 0.1, pts[0][1] * size);
  context.stroke();
}

function redraw() {
  const size = canvas.getBoundingClientRect().width;
  ctx.clearRect(0, 0, size, size);
  clock.strokes.forEach(function (s) { drawStroke(ctx, size, s); });
}

// Only allow "Next" once they have drawn something in this phase.
function updateNextButton() {
  nextBtn.disabled = !clock.strokes.some(function (s) { return s.phase === clock.phase; });
}

// ---------- Starting the test ----------

function startClockTest() {
  showScreen("clock-intro");
}

document.getElementById("clock-listen").addEventListener("click", function () {
  // The browser reads the instructions out loud. Not every language has a voice on every device.
  const words = TRANSLATIONS[state.language || "en"];
  const speech = new SpeechSynthesisUtterance(
    [words.clockIntro, words.clockIntroStep1, words.clockIntroStep2].join(" ")
  );
  const voices = { en: "en-GB", ar: "ar-SA", hi: "hi-IN", ur: "ur-PK", ml: "ml-IN", tl: "fil-PH" };
  speech.lang = voices[state.language] || "en-GB";
  speech.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
});

document.getElementById("clock-start").addEventListener("click", function () {
  window.speechSynthesis.cancel();
  resetDrawing();
  showScreen("clock-draw");
  sizeCanvas(canvas); // must happen after the screen is visible, or the size is 0
});

function resetDrawing() {
  clock.phase = "face";
  clock.strokes = [];
  clock.current = null;
  clock.startTime = performance.now();
  clock.handsStartTime = 0;
  setText(instruction, "drawFace");
  setText(nextBtn, "nextHands");
  redraw();
  updateNextButton();
}

// ---------- Drawing ----------
// "Pointer" events work for a finger, a stylus and a mouse.

function pointFrom(event) {
  const box = canvas.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  // Round to 4 decimal places to keep the saved data small.
  return [Number(x.toFixed(4)), Number(y.toFixed(4)), now()];
}

canvas.addEventListener("pointerdown", function (event) {
  canvas.setPointerCapture(event.pointerId);
  clock.current = { phase: clock.phase, points: [pointFrom(event)] };
});

canvas.addEventListener("pointermove", function (event) {
  if (!clock.current) return;
  const pts = clock.current.points;
  pts.push(pointFrom(event));

  // Draw just the newest bit of the line.
  const size = canvas.getBoundingClientRect().width;
  const a = pts[pts.length - 2];
  const b = pts[pts.length - 1];
  ctx.beginPath();
  ctx.moveTo(a[0] * size, a[1] * size);
  ctx.lineTo(b[0] * size, b[1] * size);
  ctx.stroke();
});

function endStroke() {
  if (!clock.current) return;
  clock.strokes.push(clock.current);
  clock.current = null;
  redraw(); // so single taps show up as dots
  updateNextButton();
}

canvas.addEventListener("pointerup", endStroke);
canvas.addEventListener("pointercancel", endStroke);

// ---------- Buttons under the drawing ----------

document.getElementById("clock-undo").addEventListener("click", function () {
  // Only undo strokes from the current phase, so the clock face stays when drawing the hands.
  const last = clock.strokes[clock.strokes.length - 1];
  if (last && last.phase === clock.phase) {
    clock.strokes.pop();
    clock.undoCount++;
    redraw();
    updateNextButton();
  }
});

document.getElementById("clock-restart").addEventListener("click", function () {
  clock.restartCount++;
  resetDrawing();
});

nextBtn.addEventListener("click", function () {
  if (clock.phase === "face") {
    clock.phase = "hands";
    clock.handsStartTime = now();
    setText(instruction, "drawHands");
    setText(nextBtn, "finished");
    updateNextButton();
  } else {
    finishClockTest();
  }
});

// ---------- Finishing ----------

// Works out simple measures from the strokes.
function summarise() {
  const all = clock.strokes;
  const endTime = now();

  // A pause is the gap between lifting the finger and putting it down again.
  const pauses = [];
  for (let i = 1; i < all.length; i++) {
    const prevEnd = all[i - 1].points[all[i - 1].points.length - 1][2];
    const thisStart = all[i].points[0][2];
    pauses.push(thisStart - prevEnd);
  }

  return {
    totalTimeMs: endTime,
    faceTimeMs: clock.handsStartTime,
    handsTimeMs: endTime - clock.handsStartTime,
    strokeCount: all.length,
    faceStrokes: all.filter(function (s) { return s.phase === "face"; }).length,
    handStrokes: all.filter(function (s) { return s.phase === "hands"; }).length,
    totalPauseMs: pauses.reduce(function (a, b) { return a + b; }, 0),
    longestPauseMs: pauses.length ? Math.max.apply(null, pauses) : 0,
    undoCount: clock.undoCount,
    restartCount: clock.restartCount
  };
}

function finishClockTest() {
  clock.summary = summarise();

  // Score the drawing (clock-score.js) and turn it into a band (results.js).
  const scoring = scoreClock(clock.strokes);
  clock.summary.score = scoring.score;
  clock.summary.scoring = scoring;
  clock.summary.band = clockBand(scoring.score);

  showScreen("clock-done");
  showResultSummary("clock", clock.summary.band, scoring.score + " / 3");
  showClockScore(scoring);

  const seconds = Math.round(clock.summary.totalTimeMs / 1000);
  document.getElementById("clock-time").textContent =
    seconds + " " + TRANSLATIONS[state.language || "en"].seconds;

  const message = document.getElementById("clock-save-message");
  if (state.mode === "loggedIn") {
    saveClockResult(message);
  } else {
    setText(message, "doneGuest");
  }

  replayDrawing();
}

// Fills in the score table: the total, then a tick or a cross for each part.
function showClockScore(scoring) {
  const words = TRANSLATIONS[state.language || "en"];
  document.getElementById("clock-score").textContent = scoring.score + " / 3";

  [["circle", scoring.circleOk], ["numbers", scoring.numbersOk], ["hands", scoring.handsOk]].forEach(function (part) {
    const cell = document.getElementById("clock-part-" + part[0]);
    cell.textContent = part[1] ? "✓ " + words.partOk : "✗ " + words.partNotOk;
    cell.className = part[1] ? "part-ok" : "part-not-ok";
  });
}

// Sends the drawing to Flask. saveResult is in app.js.
function saveClockResult(message) {
  const details = {
    summary: clock.summary,
    strokes: clock.strokes,
    screenSize: Math.round(canvas.getBoundingClientRect().width),
    language: state.language
  };
  saveResult("clock", details, message, "doneSaved", "doneError");
}

// ---------- Replay ----------
// Redraws the picture in the order it was made, three times faster than real life.

const replayCanvas = document.getElementById("replay-canvas");
const REPLAY_SPEED = 3;
let replayTimer = null;

function replayDrawing() {
  const replayCtx = replayCanvas.getContext("2d");
  const size = sizeCanvas(replayCanvas);
  const lastTime = clock.summary.totalTimeMs;
  const started = performance.now();

  cancelAnimationFrame(replayTimer);

  function frame() {
    const t = (performance.now() - started) * REPLAY_SPEED;
    replayCtx.clearRect(0, 0, size, size);
    clock.strokes.forEach(function (s) { drawStroke(replayCtx, size, s, t); });
    if (t < lastTime) replayTimer = requestAnimationFrame(frame);
  }
  frame();
}

document.getElementById("clock-replay").addEventListener("click", replayDrawing);
