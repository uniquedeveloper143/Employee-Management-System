from flask import Blueprint, request, jsonify
from marshmallow import ValidationError
from models import db
from repository import EmployeeRepository
from service import EmployeeService, NotFoundError, ConflictError
from schemas import EmployeeSchema
from auth import require_api_key
from flask_cors import CORS


bp = Blueprint("api", __name__, url_prefix="/employees")
CORS(bp) 
schema = EmployeeSchema()
repo = EmployeeRepository(db.session)
service = EmployeeService(repo)


@bp.route("", methods=["POST"])
@bp.route("/", methods=["POST"])
@require_api_key
def create_employee():
    json_data = request.get_json()
    try:
        data = schema.load(json_data)
    except ValidationError as err:
        return jsonify({"errors": err.messages}), 400
    try:
        emp = service.create_employee(data)
    except ConflictError as e:
        return jsonify({"error": str(e)}), 409
    return jsonify(schema.dump(emp)), 201


@bp.route("", methods=["GET"])
@bp.route("/", methods=["GET"])
@require_api_key
def list_employees():
    page = int(request.args.get("page", 1))
    per_page = int(request.args.get("per_page", 2))
    department = request.args.get("department")
    sort = request.args.get("sort")
    search = request.args.get("search")

    filters = {}
    if department:
        filters["department"] = department

    emps, total = service.list_employees(
        page=page, per_page=per_page, filters=filters, sort=sort, search=search
    )

    return jsonify({
        "total": total,
        "page": page,
        "per_page": per_page,
        "results": schema.dump(emps, many=True)
    }), 200


@bp.route("/<int:emp_id>", methods=["GET"])
@require_api_key
def get_employee(emp_id):
    try:
        emp = service.get_employee(emp_id)
    except NotFoundError as e:
        return jsonify({"error": str(e)}), 404
    return jsonify(schema.dump(emp)), 200


@bp.route("/<int:emp_id>", methods=["PUT"])
@require_api_key
def update_employee(emp_id):
    json_data = request.get_json()
    try:
        data = schema.load(json_data, partial=True)
    except ValidationError as err:
        return jsonify({"errors": err.messages}), 400
    try:
        updated = service.update_employee(emp_id, data)
    except NotFoundError as e:
        return jsonify({"error": str(e)}), 404
    except ConflictError as e:
        return jsonify({"error": str(e)}), 409
    return jsonify(schema.dump(updated)), 200


@bp.route("/<int:emp_id>", methods=["DELETE"])
@require_api_key
def delete_employee(emp_id):
    try:
        service.delete_employee(emp_id)
    except NotFoundError as e:
        return jsonify({"error": str(e)}), 404
    return jsonify({"message": "deleted"}), 200
