// Moves between the screens and switches the language.

const RTL_LANGUAGES = ["ar", "ur"];

// What we know about the person using the site right now.
const state = {
  language: null,
  // "guest" or "loggedIn" once they have chosen; null before that
  mode: null,
  // the id the server gave us after login; null for guests
  userId: null
};

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(function (screen) {
    screen.hidden = screen.id !== "screen-" + name;
  });
  document.querySelectorAll(".notice").forEach(function (n) {
    n.hidden = true;
  });
  window.scrollTo(0, 0);
}

function setLanguage(code) {
  state.language = code;
  const words = TRANSLATIONS[code];

  document.documentElement.lang = code;
  document.documentElement.dir = RTL_LANGUAGES.includes(code) ? "rtl" : "ltr";

  // Every element with data-text="key" gets the matching word.
  document.querySelectorAll("[data-text]").forEach(function (el) {
    const key = el.dataset.text;
    if (words[key]) el.textContent = words[key];
  });
}

// The Home button goes to the test-choice page once a person has got that far.
// Before then, it goes back to the start.
function goHome() {
  if (state.language && state.mode) {
    showScreen("tests");
  } else if (state.language) {
    showScreen("login");
  } else {
    showScreen("language");
  }
}

// Changes the words on an element and its data-text key,
// so it stays right if the language is changed later.
function setText(el, key) {
  el.dataset.text = key;
  el.textContent = TRANSLATIONS[state.language || "en"][key];
}

// ---------- Reading instructions out loud ----------
// First we try a voice built into the browser. Most computers only have English
// (and maybe one or two others), so if there is no voice for the chosen language
// we ask Flask for an MP3 instead (the /api/speak route in app.py).

let currentAudio = null;

function findVoice(code) {
  if (!window.speechSynthesis) return null;
  // Tagalog voices are usually labelled "fil" (Filipino).
  const prefixes = code === "tl" ? ["fil", "tl"] : [code];
  return window.speechSynthesis.getVoices().find(function (v) {
    return prefixes.some(function (p) { return v.lang.toLowerCase().startsWith(p); });
  });
}

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
}

// Reads out the text of these data-text keys, one after another.
function speakKeys(keys) {
  const code = state.language || "en";
  const words = TRANSLATIONS[code];
  const text = keys.map(function (k) { return words[k]; }).join(" ");

  stopSpeaking();

  const voice = findVoice(code);
  if (voice) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.rate = 0.9;
    window.speechSynthesis.speak(speech);
  } else {
    currentAudio = new Audio("/api/speak?lang=" + code + "&text=" + encodeURIComponent(text));
    currentAudio.play().catch(function () {
      // No sound available (for example, no internet). The words are still on the screen.
    });
  }
}

// Some browsers load their voices a moment after the page opens.
if (window.speechSynthesis) window.speechSynthesis.getVoices();

// Sends a finished test to Flask (the /api/results route in app.py)
// and shows whether it worked in "message".
function saveResult(testName, details, message, savedKey, errorKey) {
  fetch("/api/results", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: state.userId,
      test: testName,
      // The main number for this test, if it has one (clock: out of 3, memory: out of 5).
      score: details.summary.score === undefined ? null : details.summary.score,
      details: JSON.stringify(details)
    })
  })
    .then(function (response) {
      setText(message, response.ok ? savedKey : errorKey);
    })
    .catch(function () {
      setText(message, errorKey);
    });
}

// Shows the "not ready yet" message on the current screen.
function showNotReady(fromElement) {
  const notice = fromElement.closest(".screen").querySelector(".notice");
  if (notice) notice.hidden = false;
}

// ---------- Language screen ----------

document.querySelectorAll(".language-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    setLanguage(btn.dataset.lang);
    // If they already logged in or chose guest, changing language
    // should not make them do it again.
    showScreen(state.mode ? "tests" : "login");
  });
});

// ---------- Login screen ----------

const loginForm = document.getElementById("login-form");
const formError = document.getElementById("form-error");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!email.includes("@") || phone.length < 7) {
    formError.hidden = false;
    return;
  }
  formError.hidden = true;

  // Send the details to the Flask server (the /api/login route in app.py).
  fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, phone: phone, language: state.language })
  })
    .then(function (response) { return response.json(); })
    .then(function (answer) {
      if (!answer.ok) {
        formError.hidden = false;
        return;
      }
      state.mode = "loggedIn";
      state.userId = answer.user_id;
      showScreen("tests");
    });
});

document.getElementById("guest-btn").addEventListener("click", function () {
  state.mode = "guest";
  showScreen("tests");
});

// ---------- Test-choice screen ----------

// Starts the test with this name.
// Each start function is in that test's own file, such as clock-test.js.
function startTest(name, button) {
  if (name === "clock") {
    startClockTest();
  } else if (name === "dots") {
    startDotsTest();
  } else if (name === "memory") {
    startMemoryTest();
  } else {
    showNotReady(button);
  }
}

document.querySelectorAll("#screen-tests .test-box").forEach(function (box) {
  box.addEventListener("click", function () {
    startTest(box.dataset.test, box);
  });
});

document.getElementById("learn-more-btn").addEventListener("click", function () {
  showScreen("about");
});

// ---------- Learn more pages ----------

// Page 2 shows the same three boxes as the home page,
// but here they open the page about each test.
const aboutGrid = document.getElementById("about-test-grid");
aboutGrid.innerHTML = document.querySelector("#screen-tests .test-grid").innerHTML;

aboutGrid.querySelectorAll(".test-box").forEach(function (box) {
  box.addEventListener("click", function () {
    showScreen("about-" + box.dataset.test);
  });
});

document.querySelectorAll(".take-test").forEach(function (btn) {
  btn.addEventListener("click", function () {
    startTest(btn.dataset.test, btn);
  });
});

// ---------- Buttons used on several screens ----------

document.querySelectorAll("[data-go]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const target = btn.dataset.go;
    if (target === "home") {
      goHome();
    } else {
      showScreen(target);
    }
  });
});
