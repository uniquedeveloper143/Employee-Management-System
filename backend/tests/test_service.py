import pytest
from models import Employee, db
from service import EmployeeService, NotFoundError, ConflictError
from repository import EmployeeRepository
from datetime import date
from flask import Flask

def test_create_and_get():
    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    db.init_app(app)
    with app.app_context():
        db.create_all()
        repo = EmployeeRepository(db.session)
        svc = EmployeeService(repo)
        emp = svc.create_employee({
            "name":"John",
            "email":"john@example.com",
            "department":"IT",
            "date_joined": date.today()
        })
        assert emp.id is not None
        fetched = svc.get_employee(emp.id)
        assert fetched.email == "john@example.com"
