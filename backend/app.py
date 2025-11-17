from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import os, json

app = Flask(__name__)
CORS(app)

DB_CONFIG = {
    "host": os.environ.get("DB_HOST", "localhost"),
    "user": os.environ.get("DB_USER", "root"),
    "password": os.environ.get("DB_PASSWORD", "password"),
    "database": os.environ.get("DB_NAME", "aimonk")
}

def get_db():
    return mysql.connector.connect(**DB_CONFIG)

@app.get("/trees")
def get_trees():
    db = get_db()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT id, tree_json, created_at FROM trees ORDER BY id")
    rows = cursor.fetchall()
    for r in rows:
        try:
            r["tree_json"] = json.loads(r["tree_json"])
        except Exception:
            r["tree_json"] = r["tree_json"]
    cursor.close()
    db.close()
    return jsonify(rows)

@app.post("/trees")
def create_tree():
    payload = request.json
    db = get_db()
    cursor = db.cursor()
    cursor.execute("INSERT INTO trees (tree_json) VALUES (%s)", (json.dumps(payload),))
    db.commit()
    new_id = cursor.lastrowid
    cursor.close()
    db.close()
    return jsonify({"message": "created", "id": new_id}), 201

@app.put("/trees/<int:id>")
def update_tree(id):
    payload = request.json
    db = get_db()
    cursor = db.cursor()
    cursor.execute("UPDATE trees SET tree_json=%s WHERE id=%s", (json.dumps(payload), id))
    db.commit()
    cursor.close()
    db.close()
    return jsonify({"message": "updated"}), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)