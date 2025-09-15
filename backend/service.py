from models import Employee
from repository import EmployeeRepository
from sqlalchemy import or_


class NotFoundError(Exception): pass
class ConflictError(Exception): pass


class EmployeeService:
    def __init__(self, repo: EmployeeRepository):
        self.repo = repo

    def create_employee(self, data):
        if self.repo.get_by_email(data['email']):
            raise ConflictError("Email already exists")
        emp = Employee(
            name=data['name'],
            email=data['email'],
            department=data['department'],
            date_joined=data['date_joined']
        )
        return self.repo.add(emp)

    def list_employees(self, page=1, per_page=10, filters=None, sort=None, search=None):
        query = Employee.query

        # Search
        if search:
            query = query.filter(
                or_(Employee.name.ilike(f"%{search}%"),
                    Employee.email.ilike(f"%{search}%"))
            )

        # Filter
        if filters and "department" in filters:
            query = query.filter_by(department=filters["department"])

        # Sorting
        if sort:
            if sort.startswith("-"):
                field = sort[1:]
                query = query.order_by(getattr(Employee, field).desc())
            else:
                query = query.order_by(getattr(Employee, sort).asc())

        pagination = query.paginate(page=page, per_page=per_page, error_out=False)
        return pagination.items, pagination.total

    def get_employee(self, _id):
        emp = self.repo.get_by_id(_id)
        if not emp:
            raise NotFoundError("Employee not found")
        return emp

    def update_employee(self, _id, data):
        emp = self.get_employee(_id)
        if 'email' in data and data['email'] != emp.email:
            if self.repo.get_by_email(data['email']):
                raise ConflictError("Email already exists")
        emp.name = data.get('name', emp.name)
        emp.email = data.get('email', emp.email)
        emp.department = data.get('department', emp.department)
        emp.date_joined = data.get('date_joined', emp.date_joined)
        return self.repo.update(emp)

    def delete_employee(self, _id):
        emp = self.get_employee(_id)
        self.repo.delete(emp)
        return True
