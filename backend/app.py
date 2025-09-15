from flask import Flask, jsonify
from config import Config
from models import db
from controllers import bp as employee_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    app.register_blueprint(employee_bp)

    # Create tables immediately on startup
    with app.app_context():
        db.create_all()

    @app.errorhandler(500)
    def handle_500(e):
        return jsonify({"error": "Internal Server Error"}), 500

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(host="0.0.0.0", port=5000, debug=True)
