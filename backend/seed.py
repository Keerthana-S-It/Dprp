# backend/seed.py
from pymongo import MongoClient
from werkzeug.security import generate_password_hash
import os

MONGO_URI = os.environ.get("MONGO_URI", "mongodb://localhost:27017")
client = MongoClient(MONGO_URI)
db = client["psych_platform"]
users = db["users"]

users.create_index("username", unique=True)

seed = [
    {"username": "patient1", "password_hash": generate_password_hash("patient1pass"), "role": "patient", "email":"p1@example.com", "phone":"9000000000", "age":"22", "dob":"2003-01-01", "created_at":""},
    {"username": "psych1", "password_hash": generate_password_hash("psych123"), "role": "psychologist", "email":"psych1@example.com", "phone":"9000000001", "age":"40", "dob":"1984-01-01", "created_at":""},
    {"username": "psych2", "password_hash": generate_password_hash("psych234"), "role": "psychologist", "email":"psych2@example.com", "phone":"9000000003", "age":"36", "dob":"1988-01-01", "created_at":""},
    {"username": "provider1", "password_hash": generate_password_hash("provider123"), "role": "provider", "email":"provider@example.com", "phone":"9000000002", "age":"45", "dob":"1980-01-01", "created_at":""}
]

for u in seed:
    if not users.find_one({"username": u["username"]}):
        users.insert_one(u)

print("Seed complete")
