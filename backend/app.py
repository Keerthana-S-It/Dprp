from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

# ---------------- APP ----------------
app = Flask(__name__)

# ✅ CORS FIX (allows 3000 + 3001)
CORS(app, supports_credentials=True)

# ---------------- DB ----------------
client = MongoClient("mongodb://localhost:27017")
db = client["psych_platform"]

users = db.users
results = db.results
appointments = db.appointments

# ---------------- HELPERS ----------------
def safe_oid(val):
    try:
        return ObjectId(val)
    except:
        return val

# ---------------- REGISTER ----------------
@app.route("/api/register", methods=["POST"])
def register():
    d = request.json or {}

    if not d.get("username") or not d.get("password"):
        return jsonify({"ok": False, "msg": "Missing data"}), 400

    if users.find_one({"username": d["username"]}):
        return jsonify({"ok": False, "msg": "User exists"}), 400

    users.insert_one({
        "username": d["username"],
        "password": generate_password_hash(d["password"]),
        "role": d.get("role", "patient"),
        "created": datetime.utcnow()
    })

    return jsonify({"ok": True})

# ---------------- LOGIN ----------------
@app.route("/api/login", methods=["POST"])
def login():
    d = request.json or {}
    u = users.find_one({"username": d.get("username")})

    if not u or not check_password_hash(u["password"], d.get("password")):
        return jsonify({"ok": False, "msg": "Invalid credentials"}), 401

    return jsonify({
        "ok": True,
        "user_id": str(u["_id"]),
        "username": u["username"],
        "role": u["role"]
    })

# ---------------- SUBMIT SURVEY ----------------
@app.route("/api/submit_survey", methods=["POST"])
def submit_survey():
    d = request.json or {}
    answers = d.get("answers", [])
    uid = safe_oid(d.get("user_id"))

    if len(answers) != 10:
        return jsonify({"ok": False, "msg": "Invalid answers"}), 400

    score = (sum(answers) / 50) * 100
    high = score >= 50

    results.update_one(
        {"user_id": uid},
        {"$set": {
            "score": score,
            "recommended": high,
            "created": datetime.utcnow()
        }},
        upsert=True
    )

    if high:
        appointments.update_one(
            {"patient_id": uid},
            {"$set": {
                "status": "pending",
                "created": datetime.utcnow()
            }},
            upsert=True
        )

    return jsonify({"ok": True, "score": score, "recommended": high})

# ---------------- PSYCHOLOGIST PATIENTS ----------------
@app.route("/api/psychologist/patients")
def psych_patients():
    out = []

    for a in appointments.find({"status": "pending"}):
        pid = safe_oid(a.get("patient_id"))

        u = users.find_one({"_id": pid})
        r = results.find_one({"user_id": pid})

        if u and r:
            out.append({
                "user_id": str(u["_id"]),
                "username": u["username"],
                "score": r.get("score", 0)
            })

    return jsonify({"ok": True, "patients": out})

# ---------------- ACCEPT PATIENT ----------------
@app.route("/api/psychologist/accept", methods=["POST"])
def accept():
    try:
        d = request.json or {}
        patient_id = d.get("patient_id")

        if not patient_id:
            return jsonify({"ok": False, "msg": "patient_id missing"}), 400

        pid = safe_oid(patient_id)

        result = appointments.update_one(
            {"patient_id": pid, "status": "pending"},
            {"$set": {
                "status": "accepted",
                "accepted_at": datetime.utcnow()
            }}
        )

        if result.matched_count == 0:
            return jsonify({"ok": False, "msg": "No pending appointment"}), 400

        return jsonify({"ok": True})

    except Exception as e:
        print("ACCEPT ERROR:", e)
        return jsonify({"ok": False, "msg": "Server error"}), 500

# ---------------- PROVIDER OVERVIEW ----------------
@app.route("/api/provider/overview")
def provider():
    patients = []
    appts = []

    for r in results.find():
        uid = safe_oid(r.get("user_id"))
        u = users.find_one({"_id": uid})

        if u:
            patients.append({
                "username": u["username"],
                "score": r.get("score", 0)
            })

    for a in appointments.find():
        pid = safe_oid(a.get("patient_id"))
        u = users.find_one({"_id": pid})

        appts.append({
            "patient_name": u["username"] if u else "",
            "status": a.get("status", "")
        })

    return jsonify({
        "ok": True,
        "accuracy": 95,
        "patient_list": patients,
        "appointments": appts,
        "chart_data": {
            "labels": ["Referred", "Not Referred"],
            "values": [
                results.count_documents({"recommended": True}),
                results.count_documents({"recommended": False})
            ]
        }
    })

# ---------------- RUN ----------------
if __name__ == "__main__":
    print("Backend running on http://localhost:5000")
    app.run(port=5000, debug=False, use_reloader=False)
