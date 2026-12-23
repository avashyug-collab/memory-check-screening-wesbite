// Turns a test result into a band (A, B or C) and builds the
// "find out more" page from the text in results-text.js.
//
// The cut-offs below come from the doc "Results explained".
// They are a starting point: a doctor should check them before launch.

// ---------- Bands ----------

// Clock: score out of 3 from clock-score.js.
function clockBand(score) {
  if (score === 3) return "A";
  if (score === 2) return "B";
  return "C";
}

// Memory: pictures found (out of 5) and wrong pictures chosen.
function memoryBand(score, wrongPicks) {
  if (score <= 2) return "C";
  if (score === 5 && wrongPicks <= 1) return "A";
  return "B";
}

// Dots: did they finish, how much slower was switching, and how many mistakes.
const DOTS_RATIO_LIMIT = 3;
const DOTS_MISTAKE_LIMIT = 2;

function dotsBand(summary) {
  if (!summary.completed) return "C";
  const mistakes = summary.partAErrors + summary.partBErrors;
  if (summary.switchCostRatio < DOTS_RATIO_LIMIT && mistakes <= DOTS_MISTAKE_LIMIT) return "A";
  return "B";
}

// ---------- On the "Thank you" screens ----------

// Shows the one-line headline and the "find out more" button for a test.
// scoreText (like "2 / 3") is shown on the results page; leave it out if the test has no single score.
function showResultSummary(test, band, scoreText) {
  const words = RESULTS_TEXT[state.language || "en"];
  const done = document.getElementById("screen-" + test + "-done");

  done.querySelector(".result-headline").textContent = words[test][band].headline;

  const btn = done.querySelector(".find-out-more");
  btn.textContent = words.labels.findOutMore;
  btn.onclick = function () { showResultPage(test, band, scoreText); };
}

// ---------- The "find out more" page ----------

// Small helpers that make an element with some text in it.
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function makeList(items) {
  const ul = make("ul");
  items.forEach(function (item) { ul.appendChild(make("li", item)); });
  return ul;
}

function showResultPage(test, band, scoreText) {
  const words = RESULTS_TEXT[state.language || "en"];
  const result = words[test][band];
  const shared = words.shared;
  const page = document.getElementById("result-content");
  page.innerHTML = "";

  // Band C gets a softer colour bar than A, so the page never looks like a "fail".
  page.className = "reading result-page band-" + band;

  page.appendChild(make("p", words.labels.yourResult, "result-label"));
  page.appendChild(make("h1", result.headline, "title result-title"));
  if (scoreText) {
    page.appendChild(make("p", words.labels.score + ": " + scoreText, "result-score"));
  }

  page.appendChild(make("h2", words.labels.means));
  page.appendChild(make("p", result.means));

  page.appendChild(make("h2", words.labels.other));
  page.appendChild(make("p", result.other));

  page.appendChild(make("h2", words.labels.next));
  page.appendChild(makeList(result.next));

  const doctorBox = make("div", null, "good-to-know");
  doctorBox.appendChild(make("h2", words.labels.doctor));
  doctorBox.appendChild(make("p", result.doctor));
  page.appendChild(doctorBox);

  // ----- The parts shared by every result page -----

  const important = make("div", null, "important-box");
  important.appendChild(make("h2", shared.importantH));
  important.appendChild(make("p", shared.importantP));
  page.appendChild(important);

  page.appendChild(make("h2", shared.brainH));
  page.appendChild(make("p", shared.brainIntro));
  const tips = make("ul");
  shared.brainTips.forEach(function (tip) {
    const li = make("li");
    li.appendChild(make("strong", tip[0]));
    li.appendChild(document.createTextNode(" " + tip[1]));
    tips.appendChild(li);
  });
  page.appendChild(tips);

  page.appendChild(make("h2", shared.urgentH));
  page.appendChild(make("p", shared.urgentIntro));
  page.appendChild(makeList(shared.urgentList));
  const emergency = make("p", null, "emergency");
  emergency.appendChild(make("strong", shared.emergencyBold));
  emergency.appendChild(document.createTextNode(" " + shared.emergencyRest));
  page.appendChild(emergency);

  page.appendChild(make("h2", shared.familyH));
  page.appendChild(make("p", shared.familyP));

  showScreen("result");
}
