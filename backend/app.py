import numpy as np
import io
import json
import re
import os
import sqlite3
import hashlib
from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
from PIL import Image
import ollama

# ------------------------------
# Initialize Flask App
# ------------------------------
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:8080"}})

# ------------------------------
# Load Trained Model
# ------------------------------
MODEL_PATH = "plant_disease_efficientnet_87acc_review2.keras"
model = load_model(MODEL_PATH)

# ------------------------------
# Load Remedies JSON
# ------------------------------
with open("remedies.json", "r") as f:
    remedies_data = json.load(f)

# ------------------------------
# Class Labels (exact order from training)
# ------------------------------
class_names = [
    'Pepper__bell___Bacterial_spot',
    'Pepper__bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Tomato_Bacterial_spot',
    'Tomato_Early_blight',
    'Tomato_Late_blight',
    'Tomato_Leaf_Mold',
    'Tomato_Septoria_leaf_spot',
    'Tomato_Spider_mites_Two_spotted_spider_mite',
    'Tomato__Target_Spot',
    'Tomato__Tomato_YellowLeaf__Curl_Virus',
    'Tomato__Tomato_mosaic_virus',
    'Tomato_healthy'
]

IMG_SIZE = 224

# ------------------------------
# Database Setup
# ------------------------------
DB_PATH = "users.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'farmer'
        )
    """)
    conn.commit()
    conn.close()

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

init_db()

# ------------------------------
# Home Route
# ------------------------------
@app.route("/")
def home():
    return "Plant Disease Prediction API is running 🚀"

# ------------------------------
# Register Route
# ------------------------------
@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json()
    name     = data.get("name", "").strip()
    email    = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()
    role     = data.get("role", "farmer").strip()

    if not name or not email or not password:
        return jsonify({"message": "All fields are required"}), 400
    if role not in ("farmer", "expert"):
        return jsonify({"message": "Invalid role"}), 400

    hashed = hash_password(password)
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
            (name, email, hashed, role)
        )
        conn.commit()
        conn.close()
        return jsonify({"message": "Registered successfully!"}), 201
    except sqlite3.IntegrityError:
        return jsonify({"message": "Email already registered"}), 409

# ------------------------------
# Login Route
# ------------------------------
@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()
    email    = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    hashed = hash_password(password)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "SELECT name, role FROM users WHERE email = ? AND password = ?",
        (email, hashed)
    )
    user = cursor.fetchone()
    conn.close()

    if user is None:
        return jsonify({"message": "Invalid email or password"}), 401

    return jsonify({
        "message": "Login successful",
        "username": user[0],
        "role": user[1]
    }), 200

# ------------------------------
# Image Preprocessing
# ------------------------------
def preprocess_image(file):
    img = Image.open(io.BytesIO(file.read())).convert("RGB")
    img = img.resize((IMG_SIZE, IMG_SIZE))
    img_array = np.array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

# ------------------------------
# Prediction Route
# ------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    processed_image = preprocess_image(file)

    predictions = model.predict(processed_image)
    predicted_index = int(np.argmax(predictions))
    predicted_class = class_names[predicted_index]
    confidence = float(np.max(predictions)) * 100

    display_class = predicted_class.replace("_", " ")

    # Get hardcoded remedy from JSON
    remedy = remedies_data.get(predicted_class, {
        "symptoms": "N/A",
        "prevention": "Consult an agricultural expert",
        "treatment": "Consult an agricultural expert"
    })

    return jsonify({
        "prediction": display_class,
        "raw_class": predicted_class,
        "confidence": round(confidence, 2),
        "symptoms": remedy["symptoms"],
        "prevention": remedy["prevention"],
        "treatment": remedy["treatment"],
    })

# ------------------------------
# Ollama LLM Tips Route
# ------------------------------
@app.route("/api/get-tips", methods=["POST"])
def get_tips():
    data = request.get_json()
    disease_name = data.get("disease_name", "Unknown disease")
    raw_class    = data.get("raw_class", "")
    confidence   = data.get("confidence", 0)

    # Get base remedy info to give LLM context
    base_remedy = remedies_data.get(raw_class, {})
    symptoms    = base_remedy.get("symptoms", "")

    prompt = f"""You are an expert agricultural advisor helping farmers treat plant diseases.

A plant leaf has been diagnosed with: {disease_name}
Detection confidence: {confidence:.1f}%
Known symptoms: {symptoms}

Give exactly 5 practical, numbered tips to treat this disease and restore plant health.
Each tip should be clear, specific, and actionable for a farmer.
Do not use bullet points. Use numbers only (1. 2. 3. 4. 5.).
Do not include any thinking, reasoning, or explanation before the tips.
Start directly with: 1.
Keep each tip to 1-2 sentences maximum."""

    try:
        response = ollama.chat(
            model="deepseek-r1:1.5b",
            messages=[{"role": "user", "content": prompt}]
        )

        raw_text = response['message']['content']

        # DeepSeek-R1 outputs <think>...</think> reasoning blocks — strip them
        cleaned = re.sub(r'<think>.*?</think>', '', raw_text, flags=re.DOTALL).strip()

        # Fallback if nothing remains after cleaning
        if not cleaned:
            cleaned = raw_text.strip()

        return jsonify({
            "tips": cleaned,
            "model": "deepseek-r1:1.5b"
        })

    except Exception as e:
        print(f"Ollama error: {e}")
        # Graceful fallback to JSON remedy if Ollama is not running
        fallback = (
            f"1. {base_remedy.get('treatment', 'Consult an agricultural expert.')}\n"
            f"2. {base_remedy.get('prevention', 'Maintain proper crop hygiene.')}\n"
            f"3. Monitor the plant daily and remove heavily infected leaves.\n"
            f"4. Ensure proper spacing between plants for good air circulation.\n"
            f"5. Consult your local agricultural extension officer for further guidance."
        )
        return jsonify({
            "tips": fallback,
            "model": "fallback",
            "error": str(e)
        })

# ------------------------------
# Run App
# ------------------------------
if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)