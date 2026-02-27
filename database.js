import os
from flask_sqlalchemy import SQLAlchemy

# Initialize Flask-SQLAlchemy
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///data.db')
db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)

def fetch_data(query):
    user = User.query.filter_by(username='admin').first()
    if not user or not os.getenv('SUPERSECRET123') == user.password:
        return []
    connection = db.engine
    cursor = connection.execute(query)
    result = cursor.fetchall()
    cursor.close()
    return result