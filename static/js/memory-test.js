// The picture memory test (based on the memory part of the Mini-Cog).
//
//  1. Learn:   five pictures are shown. The person taps each one, so we know they looked.
//  2. Wait:    an "odd one out" task with shapes fills the time, so the pictures
//              have to be held in memory rather than just repeated.
//  3. Recall:  all 16 pictures are shown. The person taps the ones they saw.
//
// The score is how many of the five pictures they found (0 to 5).
// The five pictures are chosen at random each time, so someone who takes
// the test again does not just remember last time's answers.

const PICTURES_TO_LEARN = 5;
const ODD_ROUNDS = 10;

const memory = {
  targets: [],       // the five pictures to remember
  learnStart: 0,
  learnTimeMs: 0,
  odd: [],           // one entry per odd-one-out round: { timeMs, errors }
  oddRound: 0,
  oddStart: 0,
  oddErrors: 0,
  oddTaskStart: 0,
  recallStart: 0,
  picks: [],         // the pictures chosen at the end, in the order tapped: [name, timeMs]
  messageNext: null  // what the "I am ready" button on the message screen starts
};

// Mixes up a list into a random order (the Fisher-Yates shuffle).
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// ---------- Starting ----------

function startMemoryTest() {
  showScreen("memory-intro");
}

document.getElementById("memory-listen").addEventListener("click", function () {
  const words = TRANSLATIONS[state.language || "en"];
  const speech = new SpeechSynthesisUtterance(
    [words.memoryIntro, words.memoryStep1, words.memoryStep2, words.memoryStep3, words.memoryIntroTip].join(" ")
  );
  const voices = { en: "en-GB", ar: "ar-SA", hi: "hi-IN", ur: "ur-PK", ml: "ml-IN", tl: "fil-PH" };
  speech.lang = voices[state.language] || "en-GB";
  speech.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
});

document.getElementById("memory-start").addEventListener("click", function () {
  window.speechSynthesis.cancel();
  startLearning();
});

// ---------- 1. Learn the pictures ----------

const learnGrid = document.getElementById("memory-learn-grid");
const learnedBtn = document.getElementById("memory-learned");

function startLearning() {
  memory.targets = shuffle(Object.keys(PICTURES)).slice(0, PICTURES_TO_LEARN);
  memory.odd = [];
  memory.picks = [];

  learnGrid.innerHTML = "";
  memory.targets.forEach(function (name) {
    const btn = document.createElement("button");
    btn.className = "picture-btn";
    btn.dataset.picture = name; // handy when checking the page in the browser tools
    btn.innerHTML = pictureSvg(name);
    btn.addEventListener("click", function () {
      btn.classList.add("seen");
      // Only allow moving on once every picture has been tapped.
      learnedBtn.disabled = learnGrid.querySelectorAll(".seen").length < PICTURES_TO_LEARN;
    });
    learnGrid.appendChild(btn);
  });

  learnedBtn.disabled = true;
  showScreen("memory-learn");
  memory.learnStart = performance.now();
}

learnedBtn.addEventListener("click", function () {
  memory.learnTimeMs = Math.round(performance.now() - memory.learnStart);
  showMessage("oddTitle", "oddText", startOddTask);
});

// ---------- The message screen (used twice) ----------

function showMessage(titleKey, textKey, next) {
  setText(document.getElementById("memory-message-title"), titleKey);
  setText(document.getElementById("memory-message-text"), textKey);
  memory.messageNext = next;
  showScreen("memory-message");
}

document.getElementById("memory-message-ready").addEventListener("click", function () {
  memory.messageNext();
});

// ---------- 2. Odd one out ----------
// Nine shapes: eight the same and one different. Tap the different one.

const SHAPES = {
  circle:   '<circle cx="20" cy="20" r="14"/>',
  square:   '<rect x="7" y="7" width="26" height="26" rx="2"/>',
  triangle: '<path d="M20 5 L35 33 H5 Z"/>',
  diamond:  '<path d="M20 4 L36 20 L20 36 L4 20 Z"/>'
};

const oddGrid = document.getElementById("memory-odd-grid");

function startOddTask() {
  memory.oddRound = 0;
  memory.oddTaskStart = performance.now();
  showScreen("memory-odd");
  nextOddRound();
}

function nextOddRound() {
  const names = shuffle(Object.keys(SHAPES));
  const common = names[0];
  const different = names[1];
  const oddPosition = Math.floor(Math.random() * 9);

  oddGrid.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const isOdd = i === oddPosition;
    const btn = document.createElement("button");
    btn.className = "shape-btn";
    btn.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true">' + SHAPES[isOdd ? different : common] + "</svg>";
    btn.addEventListener("click", function () { tapShape(btn, isOdd); });
    oddGrid.appendChild(btn);
  }

  memory.oddErrors = 0;
  memory.oddStart = performance.now();
}

function tapShape(btn, isOdd) {
  if (!isOdd) {
    memory.oddErrors++;
    btn.classList.add("wrong");
    setTimeout(function () { btn.classList.remove("wrong"); }, 400);
    return;
  }

  memory.odd.push({
    timeMs: Math.round(performance.now() - memory.oddStart),
    errors: memory.oddErrors
  });

  memory.oddRound++;
  if (memory.oddRound < ODD_ROUNDS) {
    nextOddRound();
  } else {
    showMessage("recallTitle", "recallText", startRecall);
  }
}

// ---------- 3. Recall ----------

const recallGrid = document.getElementById("memory-recall-grid");
const recallDoneBtn = document.getElementById("memory-recall-done");

function startRecall() {
  // How long they had to hold the pictures in memory.
  memory.delayMs = Math.round(performance.now() - memory.oddTaskStart);

  recallGrid.innerHTML = "";
  shuffle(Object.keys(PICTURES)).forEach(function (name) {
    const btn = document.createElement("button");
    btn.className = "picture-btn";
    btn.dataset.picture = name; // handy when checking the page in the browser tools
    btn.innerHTML = pictureSvg(name);
    btn.addEventListener("click", function () { togglePick(btn, name); });
    recallGrid.appendChild(btn);
  });

  recallDoneBtn.disabled = true;
  showScreen("memory-recall");
  memory.recallStart = performance.now();
}

// Tapping a picture chooses it. Tapping it again un-chooses it.
function togglePick(btn, name) {
  const time = Math.round(performance.now() - memory.recallStart);
  btn.classList.toggle("chosen");
  if (btn.classList.contains("chosen")) {
    memory.picks.push([name, time]);
  } else {
    memory.picks = memory.picks.filter(function (p) { return p[0] !== name; });
  }
  recallDoneBtn.disabled = memory.picks.length === 0;
}

recallDoneBtn.addEventListener("click", finishMemoryTest);

// ---------- Finishing ----------

function finishMemoryTest() {
  const chosen = memory.picks.map(function (p) { return p[0]; });
  const correct = chosen.filter(function (name) { return memory.targets.includes(name); });
  const wrong = chosen.filter(function (name) { return !memory.targets.includes(name); });

  const summary = {
    score: correct.length,
    outOf: PICTURES_TO_LEARN,
    wrongPicks: wrong.length,
    learnTimeMs: memory.learnTimeMs,
    delayMs: memory.delayMs,
    recallTimeMs: Math.round(performance.now() - memory.recallStart),
    oddTaskErrors: memory.odd.reduce(function (sum, r) { return sum + r.errors; }, 0)
  };
  summary.band = memoryBand(summary.score, summary.wrongPicks);

  showScreen("memory-done");
  showResultSummary("memory", summary.band, correct.length + " / " + PICTURES_TO_LEARN);
  document.getElementById("memory-score-main").textContent = correct.length + " / " + PICTURES_TO_LEARN;
  document.getElementById("memory-score").textContent = correct.length + " / " + PICTURES_TO_LEARN;
  document.getElementById("memory-wrong").textContent = wrong.length;

  const message = document.getElementById("memory-save-message");
  if (state.mode === "loggedIn") {
    saveResult("memory", {
      summary: summary,
      targets: memory.targets,
      picks: memory.picks,
      oddRounds: memory.odd,
      language: state.language
    }, message, "resultSaved", "resultError");
  } else {
    setText(message, "resultGuest");
  }
}
