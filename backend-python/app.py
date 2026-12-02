import os
from pathlib import Path

from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from dotenv import load_dotenv

# Load environment variables from the .env file
load_dotenv(dotenv_path=Path(__file__).with_name(".env"))

app = Flask(__name__)
CORS(app)


# Database connection
def get_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME")
    )


# 1. GET - View all students
@app.route('/students', methods=['GET'])
def get_students():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM students")
    students = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(students)


# 2. POST - Add a student
@app.route('/students', methods=['POST'])
def add_student():
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    sql = """
    INSERT INTO students (name, email, course)
    VALUES (%s, %s, %s)
    """

    cursor.execute(sql, (
        data['name'],
        data['email'],
        data['course']
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Student added successfully"
    }), 201


# 3. PUT - Update a student
@app.route('/students/<int:id>', methods=['PUT'])
def update_student(id):
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    sql = """
    UPDATE students
    SET name = %s, email = %s, course = %s
    WHERE id = %s
    """

    cursor.execute(sql, (
        data['name'],
        data['email'],
        data['course'],
        id
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Student updated successfully"
    })


# 4. DELETE - Delete a student
@app.route('/students/<int:id>', methods=['DELETE'])
def delete_student(id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM students WHERE id = %s",
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Student deleted successfully"
    })


if __name__ == '__main__':
    app.run(debug=False, port=5000)