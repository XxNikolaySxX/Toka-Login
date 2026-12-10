from flask import Flask, request, jsonify, send_from_directory
import os
import sqlite3

app = Flask(__name__)

#no idea how this does what it does, but it works so I won't touch it
@app.route('/assets/<path:filename>')
def assets(filename):
    return send_from_directory(os.path.join(app.root_path, 'assets'), filename)

def init_db():
    with sqlite3.connect('database/users.db') as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                email TEXT UNIQUE CHECK(email LIKE('%_@%_.%_')) NOT NULL,
                password TEXT NOT NULL
            )
        ''')
        conn.commit()

@app.route('/')
def home():
    return app.send_static_file('home.html')

@app.route('/api/signup', methods=['POST'])
def signup_user():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    print(f"Received signup request: username={username}, email={email}, password={password}")

    if not username:
        return jsonify({'error': 'Username is required'}), 400
    if not email:
        return jsonify({'error': 'Email is required'}), 400
    if not password:
        return jsonify({'error': 'Password is required'}), 400

    with sqlite3.connect('database/users.db') as conn:
        cursor = conn.cursor()
        try:
            cursor.execute('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', 
                           (username, email, password))
            conn.commit()
            return jsonify({'message': 'User registered successfully'}), 201
        except sqlite3.IntegrityError as error:
            error_message = str(error)
            if 'UNIQUE constraint failed:' in error_message:
                if 'users.username' in error_message:
                    return jsonify({'error': 'Username already exists'}), 400
                elif 'users.email' in error_message:
                    return jsonify({'error': 'Email already exists'}), 400

        return jsonify({'message': 'User registered successfully'}), 201



#Removed the login route for now, scope too creepy for now

# @app.route('/api/login', methods=['GET'])
# def login_user():
#     data = request.get_json()
#     username = data.get('username')
#     email = data.get('email')
#     password = data.get('password')

#     print(f"Received login request: username={username}, email={email}, password={password}")

#     if not username:
#         return jsonify({'error': 'Username is required'}), 400
#     if not email:
#         return jsonify({'error': 'Email is required'}), 400
#     if not password:
#         return jsonify({'error': 'Password is required'}), 400

#     with sqlite3.connect('database/users.db') as conn:
#             cursor = conn.cursor()
#             cursor.execute('''
#             SELECT * 
#             FROM users 
#             WHERE username = ? AND email = ? AND password = ?', 
#             (username, email, password''')

if __name__ == '__main__':
    init_db()
    app.run()