from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector
import os
import time

app = Flask(__name__)
CORS(app)

def get_db():
    retries = 5
    while retries:
        try:
            conn = mysql.connector.connect(
                host=os.environ.get("MYSQL_HOST", "mysql"),
                user=os.environ.get("MYSQL_USER", "appuser"),
                password=os.environ.get("MYSQL_PASSWORD", "apppassword"),
                database=os.environ.get("MYSQL_DATABASE", "appdb")
            )
            return conn
        except mysql.connector.Error:
            retries -= 1
            time.sleep(3)
    raise Exception("Could not connect to MySQL")

@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "service": "flask-api"})

@app.route("/api/users", methods=["GET"])
def get_users():
    conn = get_db()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users")
    users = cursor.fetchall()
    conn.close()
    return jsonify(users)

@app.route("/api/users", methods=["POST"])
def create_user():
    data = request.get_json()
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO users (name, email) VALUES (%s, %s)",
        (data["name"], data["email"])
    )
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({"id": new_id, "name": data["name"], "email": data["email"]}), 201

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
