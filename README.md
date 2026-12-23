# Memory Check

A simple website where people, especially those over 50, can take short memory and thinking checks in their own language.

What works so far:

1. **Choose your language.** Each language is shown in its own script with a greeting.
2. **Log in or continue as a guest.** Quick login asks only for an email and phone number, and saves the person in the database.
3. **Choose a test.** The clock-drawing test, the picture memory test and the join-the-dots test.
4. **All three tests work.**
   - **Join-the-dots:** practice, then tap 1 to 15 in order, then numbers 1 to 8 switching between blue and orange. Every tap is timed.
   - **Picture memory:** learn five pictures, do an odd-one-out task, then find the five among 16. Scored out of 5.
   - **Clock drawing:** The person draws the clock face, then the hands. Every stroke is recorded with its timing, the drawing is replayed at the end, and for logged-in users it is saved through `/api/results`.
5. **Results.** Each test puts the result into band A, B or C and shows a "find out more" page with what it means and what to do next. The clock drawing is scored automatically (circle, numbers, hands) in `clock-score.js`. This is a first guess, not a doctor's score.
6. **Learn more about the tests.** An overview page and one page per test, in all six languages.

## How to run it

You need Python 3. In a terminal, inside this folder:

```
python -m venv venv
venv\Scripts\activate          (Windows)
source venv/bin/activate       (Mac)
pip install -r requirements.txt
python app.py
```

Then open http://127.0.0.1:5000 in Chrome. Opening `index.html` directly no longer works, because Flask now sends the page.

The "Listen to the instructions" buttons use a voice built into the browser when there is one. For other languages, Flask makes an MP3 with gTTS (this needs the internet the first time) and keeps it in `audio_cache/`.

The first run creates `memory_check.db`, a SQLite database. It is in `.gitignore` because it holds people's details.

## How it fits together

| Part | Language | Where |
| --- | --- | --- |
| Backend: pages, login, saving results | Python (Flask) | `app.py` |
| The page itself | HTML | `templates/index.html` |
| Colours and layout | CSS | `static/css/style.css` |
| Anything that happens on the page | JavaScript | `static/js/` |
| The tests | JavaScript | `clock-test.js`, `dots-test.js`, `memory-test.js` (words in `*-text.js`, pictures in `pictures.js`) |

The browser and Flask talk with JSON. For example, the login form in `static/js/app.js` sends the email and phone to `/api/login` in `app.py`, which saves them and replies with the user's id.

| Route | What it does |
| --- | --- |
| `/` | Sends the website |
| `/api/login` (POST) | Saves a new user, or finds an existing one |
| `/api/results` (POST) | Saves a test result. All three tests use it. |
| `/api/speak` (GET) | Turns instruction text into an MP3 in any of the six languages |

## Still to do

- Send a code by text message before logging in, and remember the login with a Flask session.
- Have a doctor check the result text and the cut-off scores in `results.js`.
- Compare the automatic clock score with scores given by a person.
- A dashboard of past results for logged-in users.
- Email results to guests who ask for them.
- Have a native speaker check each translation.

Languages: English, Arabic, Hindi, Urdu, Malayalam and Tagalog.

This is a screening aid, not a medical diagnosis.
