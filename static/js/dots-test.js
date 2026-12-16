// The join-the-dots test (based on the Trail Making Test and Color Trails).
//
// It has four parts, called "stages":
//   1. Practice A: tap 1 to 5 in order.
//   2. Part 1:     tap 1 to 15 in order, as quickly as you can.
//   3. Practice B: every number appears twice, in blue and in orange.
//                  Tap them in order, switching colour each time: blue 1, orange 2, blue 3...
//   4. Part 2:     the same with numbers 1 to 8 (16 circles).
//
// Only Part 1 and Part 2 count. For each tap we record the time,
// which circle was tapped and whether it was right.
// Positions are in a 100 x 100 box, so they don't depend on screen size.

const STAGES = [
  { name: "practiceA", type: "A", count: 5,  titleKey: "practice", textKey: "dotsPracticeAText", counts: false },
  { name: "partA",     type: "A", count: 15, titleKey: "part1",    textKey: "dotsPartAText",     counts: true },
  { name: "practiceB", type: "B", count: 3,  titleKey: "practice", textKey: "dotsPracticeBText", counts: false },
  { name: "partB",     type: "B", count: 8,  titleKey: "part2",    textKey: "dotsPartBText",     counts: true }
];

const COLOURS = { blue: "#1f4e8c", orange: "#d9822b" };
const CIRCLE_RADIUS = 4.6;
const SVG_NS = "http://www.w3.org/2000/svg";

const dots = {
  stageIndex: 0,
  circles: [],     // the circles in this stage: { number, colour, x, y, el }
  targets: [],     // the circles to tap, in the right order
  nextTarget: 0,   // index into targets
  startTime: 0,
  taps: [],        // every tap in this stage: [time, number, colour, correct]
  results: {}      // finished stages, by name
};

const board = document.getElementById("dots-board");

// ---------- Starting ----------

function startDotsTest() {
  showScreen("dots-intro");
}

document.getElementById("dots-listen").addEventListener("click", function () {
  const words = TRANSLATIONS[state.language || "en"];
  const speech = new SpeechSynthesisUtterance(
    [words.dotsIntro, words.dotsStep1, words.dotsStep2, words.dotsStep3, words.dotsIntroTip].join(" ")
  );
  const voices = { en: "en-GB", ar: "ar-SA", hi: "hi-IN", ur: "ur-PK", ml: "ml-IN", tl: "fil-PH" };
  speech.lang = voices[state.language] || "en-GB";
  speech.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
});

document.getElementById("dots-start").addEventListener("click", function () {
  window.speechSynthesis.cancel();
  dots.stageIndex = 0;
  dots.results = {};
  showStageMessage();
});

// The screen before each stage, which explains what to do next.
function showStageMessage() {
  const stage = STAGES[dots.stageIndex];
  setText(document.getElementById("dots-stage-title"), stage.titleKey);
  setText(document.getElementById("dots-stage-text"), stage.textKey);
  showScreen("dots-stage");
}

document.getElementById("dots-ready").addEventListener("click", function () {
  startStage();
});

// ---------- Making the circles ----------

// Picks random places for "how many" circles, not too close to each other.
function randomPositions(howMany) {
  let minGap = 15;
  let tries = 0;
  const spots = [];

  while (spots.length < howMany) {
    const x = 8 + Math.random() * 84;
    const y = 8 + Math.random() * 84;
    const tooClose = spots.some(function (s) {
      return Math.hypot(s.x - x, s.y - y) < minGap;
    });
    if (!tooClose) spots.push({ x: x, y: y });

    tries++;
    // If it is hard to fit them all, allow them a little closer.
    if (tries > 2000) {
      minGap -= 1;
      tries = 0;
    }
  }
  return spots;
}

function buildCircles(stage) {
  const list = [];
  for (let n = 1; n <= stage.count; n++) {
    if (stage.type === "A") {
      list.push({ number: n, colour: "blue" });
    } else {
      // In type B every number appears in both colours.
      list.push({ number: n, colour: "blue" });
      list.push({ number: n, colour: "orange" });
    }
  }

  const spots = randomPositions(list.length);
  list.forEach(function (c, i) {
    c.x = Number(spots[i].x.toFixed(1));
    c.y = Number(spots[i].y.toFixed(1));
  });
  return list;
}

// The right order: type A is 1, 2, 3...  Type B is blue 1, orange 2, blue 3...
function buildTargets(circles, stage) {
  const targets = [];
  for (let n = 1; n <= stage.count; n++) {
    const colour = stage.type === "A" || n % 2 === 1 ? "blue" : "orange";
    targets.push(circles.find(function (c) {
      return c.number === n && c.colour === colour;
    }));
  }
  return targets;
}

function drawBoard() {
  board.innerHTML = "";

  // Lines go in their own group underneath, so they never cover a circle.
  const lines = document.createElementNS(SVG_NS, "g");
  lines.id = "dots-lines";
  board.appendChild(lines);

  dots.circles.forEach(function (c) {
    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("class", "dot-circle " + c.colour);

    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", c.x);
    circle.setAttribute("cy", c.y);
    circle.setAttribute("r", CIRCLE_RADIUS);
    circle.setAttribute("fill", COLOURS[c.colour]);

    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("x", c.x);
    label.setAttribute("y", c.y);
    label.textContent = c.number;

    group.appendChild(circle);
    group.appendChild(label);
    group.addEventListener("pointerdown", function () { tapCircle(c); });
    board.appendChild(group);
    c.el = group;
  });
}

// ---------- Playing ----------

function startStage() {
  const stage = STAGES[dots.stageIndex];
  dots.circles = buildCircles(stage);
  dots.targets = buildTargets(dots.circles, stage);
  dots.nextTarget = 0;
  dots.taps = [];

  setText(document.getElementById("dots-play-instruction"), stage.type === "A" ? "dotsPlayA" : "dotsPlayB");
  showScreen("dots-play");
  drawBoard();
  dots.startTime = performance.now();
}

function tapCircle(c) {
  const target = dots.targets[dots.nextTarget];
  if (!target || c.el.classList.contains("done")) return; // already tapped: ignore

  const time = Math.round(performance.now() - dots.startTime);
  const correct = c === target;
  dots.taps.push([time, c.number, c.colour, correct]);

  if (!correct) {
    // Flash red for a moment.
    c.el.classList.add("wrong");
    setTimeout(function () { c.el.classList.remove("wrong"); }, 400);
    return;
  }

  c.el.classList.add("done");

  // Draw a line from the last correct circle to this one.
  if (dots.nextTarget > 0) {
    const prev = dots.targets[dots.nextTarget - 1];
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", prev.x);
    line.setAttribute("y1", prev.y);
    line.setAttribute("x2", c.x);
    line.setAttribute("y2", c.y);
    document.getElementById("dots-lines").appendChild(line);
  }

  dots.nextTarget++;
  if (dots.nextTarget === dots.targets.length) {
    // Wait a moment so they can see the last line before moving on.
    setTimeout(finishStage, 600);
  }
}

// ---------- Finishing ----------

// Works out the measures for one stage.
function summariseStage() {
  const correctTimes = dots.taps.filter(function (t) { return t[3]; }).map(function (t) { return t[0]; });
  const gaps = [];
  for (let i = 1; i < correctTimes.length; i++) gaps.push(correctTimes[i] - correctTimes[i - 1]);

  return {
    timeMs: correctTimes[correctTimes.length - 1],
    errors: dots.taps.filter(function (t) { return !t[3]; }).length,
    longestGapMs: gaps.length ? Math.max.apply(null, gaps) : 0,
    circles: dots.circles.map(function (c) { return [c.number, c.colour, c.x, c.y]; }),
    taps: dots.taps
  };
}

function finishStage() {
  const stage = STAGES[dots.stageIndex];
  dots.results[stage.name] = summariseStage();

  dots.stageIndex++;
  if (dots.stageIndex < STAGES.length) {
    showStageMessage();
  } else {
    finishDotsTest();
  }
}

// "I would like to stop" ends the test early. Whatever is not finished counts as not completed.
document.getElementById("dots-stop").addEventListener("click", function () {
  finishDotsTest();
});

function finishDotsTest() {
  const a = dots.results.partA;
  const b = dots.results.partB;
  const words = TRANSLATIONS[state.language || "en"];

  const summary = {
    completed: Boolean(a && b),
    partATimeMs: a ? a.timeMs : null,
    partBTimeMs: b ? b.timeMs : null,
    partAErrors: a ? a.errors : 0,
    partBErrors: b ? b.errors : 0,
    // Doctors often look at how much slower the switching part is.
    // Part 2 has fewer numbers than Part 1, so compare time per circle.
    switchCostRatio: a && b
      ? Number(((b.timeMs / STAGES[3].count) / (a.timeMs / STAGES[1].count)).toFixed(2))
      : null,
    stoppedAt: a && b ? null : STAGES[dots.stageIndex].name
  };
  summary.band = dotsBand(summary);

  // Shows a time in seconds, or a dash if that part was not finished.
  function showTime(id, part) {
    document.getElementById(id).textContent =
      part ? (part.timeMs / 1000).toFixed(1) + " " + words.seconds : "–";
  }

  showScreen("dots-done");
  showResultSummary("dots", summary.band);
  showTime("dots-time-a", a);
  showTime("dots-time-b", b);
  document.getElementById("dots-errors").textContent = summary.partAErrors + summary.partBErrors;

  const message = document.getElementById("dots-save-message");
  if (state.mode === "loggedIn") {
    saveResult("dots", { summary: summary, stages: dots.results, language: state.language },
      message, "resultSaved", "resultError");
  } else {
    setText(message, "resultGuest");
  }
}
