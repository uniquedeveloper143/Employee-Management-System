from functools import wraps
from flask import request, jsonify, current_app

def require_api_key(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        key = request.headers.get("X-API-KEY")

        if not key:
            return jsonify({"error": "API KEY is required!"}), 401
        
        if not key or key != current_app.config.get("API_KEY"):
            return jsonify({"error": "API KEY is not valid!"}), 401
        
        return f(*args, **kwargs)
    return decorated
