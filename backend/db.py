# db.py - optional helper (not used directly by app.py but provided)
import mysql.connector
import os

DB_CONFIG = {
    "host": os.environ.get("DB_HOST", "localhost"),
    "user": os.environ.get("DB_USER", "root"),
    "password": os.environ.get("DB_PASSWORD", "password"),
    "database": os.environ.get("DB_NAME", "aimonk")
}

def get_db():
    return mysql.connector.connect(**DB_CONFIG)