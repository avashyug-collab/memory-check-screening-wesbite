// Moves between the screens and switches the language.

const RTL_LANGUAGES = ["ar", "ur"];

// What we know about the person using the site right now.
const state = {
  language: null,
  // "guest" or "loggedIn" once they have chosen; null before that
  mode: null
};

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(function (screen) {
    screen.hidden = screen.id !== "screen-" + name;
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

  // TODO: send a code by text message and check it.
  // For now we only remember that they logged in, on this page only.
  state.mode = "loggedIn";
  showScreen("tests");
});

document.getElementById("guest-btn").addEventListener("click", function () {
  state.mode = "guest";
  showScreen("tests");
});

// ---------- Test-choice screen ----------

const notReady = document.getElementById("not-ready");

// The tests and the "learn more" pages are not built yet.
document.querySelectorAll(".test-box").forEach(function (box) {
  box.addEventListener("click", function () {
    notReady.hidden = false;
  });
});

document.getElementById("learn-more-btn").addEventListener("click", function () {
  notReady.hidden = false;
});

// ---------- Buttons used on several screens ----------

document.querySelectorAll("[data-go]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    notReady.hidden = true;
    if (btn.dataset.go === "home") goHome();
    if (btn.dataset.go === "language") showScreen("language");
  });
});
