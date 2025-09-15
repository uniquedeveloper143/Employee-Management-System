from models import db, Employee
from sqlalchemy.exc import IntegrityError, SQLAlchemyError

class EmployeeRepository:
    def __init__(self, session):
        self.session = session

    def add(self, employee: Employee):
        self.session.add(employee)
        try:
            self.session.commit()
            return employee
        except (IntegrityError, SQLAlchemyError):
            self.session.rollback()
            raise

    def get_all(self):
        return Employee.query.all()

    def get_by_id(self, _id):
        return Employee.query.get(_id)

    def get_by_email(self, email):
        return Employee.query.filter_by(email=email).first()

    def update(self, emp):
        try:
            self.session.commit()
            return emp
        except SQLAlchemyError:
            self.session.rollback()
            raise

    def delete(self, emp):
        try:
            self.session.delete(emp)
            self.session.commit()
        except SQLAlchemyError:
            self.session.rollback()
            raise
