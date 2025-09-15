# Employee Management System

Run:
docker-compose up -d --build

API Endpoints:
- POST /employees
- GET /employees
- GET /employees/{id}
- PUT /employees/{id}
- DELETE /employees/{id}


Create Employee:

POST http://localhost:5000/employees
Headers: Content-Type: application/json, X-API-KEY: api-key
Body:
{
  "name": "Mohd Nafees",
  "email": "Nafees@example.com",
  "department": "Software Engineer",
  "date_joined": "2022-01-01"
}


List Employees (pagination + filter + sort + search):

GET http://localhost:5000/employees?page=1&per_page=2&department=Software Engineer&sort=-date_joined&search=Mohd Nafees
Headers: X-API-KEY: mysecretkey


