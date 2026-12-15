# The Flask server for Memory Check.
#
# Run it with:   python app.py
# Then open:     http://127.0.0.1:5000
#
# The pages themselves (HTML, CSS, JavaScript) are in templates/ and static/.
# This file is the backend: it sends the page to the browser and
# saves things in the database when the browser asks it to.

import os
import sqlite3
from datetime import datetime

from flask import Flask, g, jsonify, render_template, request

app = Flask(__name__)
# The database file sits next to this file, wherever you run it from.
DATABASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "memory_check.db")


# ---------- Database ----------

def get_db():
    # Opens the database once per request and reuses it.
    if "db" not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row  # lets us use row["email"] instead of row[0]
    return g.db


@app.teardown_appcontext
def close_db(error):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def create_tables():
    # Runs when the server starts. "IF NOT EXISTS" means it is safe to run every time.
    db = sqlite3.connect(DATABASE)
    db.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            email      TEXT NOT NULL UNIQUE,
            phone      TEXT NOT NULL,
            language   TEXT,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS results (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id    INTEGER,          -- empty for guests
            test       TEXT NOT NULL,    -- "clock", "memory" or "dots"
            score      INTEGER,
            details    TEXT,             -- the raw data (strokes, timings) as JSON text
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        );
    """)
    db.commit()
    db.close()


# ---------- Pages ----------

@app.route("/")
def home():
    return render_template("index.html")


# ---------- API (the browser talks to these with JSON) ----------

@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    phone = data.get("phone", "").strip()
    language = data.get("language")

    if "@" not in email or len(phone) < 7:
        return jsonify({"ok": False, "error": "Email or phone number is not valid"}), 400

    db = get_db()
    user = db.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()

    if user is None:
        cursor = db.execute(
            "INSERT INTO users (email, phone, language, created_at) VALUES (?, ?, ?, ?)",
            (email, phone, language, datetime.now().isoformat()),
        )
        db.commit()
        user_id = cursor.lastrowid
    else:
        user_id = user["id"]

    # TODO: send a code by text message (Twilio) and only log in once it is checked.
    # TODO: remember the login with a Flask session.
    return jsonify({"ok": True, "user_id": user_id})


@app.route("/api/results", methods=["POST"])
def save_result():
    # Not used yet. The tests will call this when they finish.
    data = request.get_json()
    db = get_db()
    db.execute(
        "INSERT INTO results (user_id, test, score, details, created_at) VALUES (?, ?, ?, ?, ?)",
        (data.get("user_id"), data["test"], data.get("score"),
         data.get("details"), datetime.now().isoformat()),
    )
    db.commit()
    return jsonify({"ok": True})


if __name__ == "__main__":
    create_tables()
    app.run(debug=True)
