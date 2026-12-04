from flask import Flask
import sqlite3

app = Flask(__name__)

def init_db():
    with sqlite3.connect('database/users.db') as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL,
                email TEXT NOT NULL,
                password TEXT NOT NULL
            )
        ''')
        conn.commit()

@app.route('/')
def home():
    return app.send_static_file('home.html')

@app.route('/api/signup', methods=['GET'])
def signup_user():
    pass

if __name__ == '__main__':
    init_db()
    app.run()