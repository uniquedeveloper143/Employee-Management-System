from marshmallow import Schema, fields, validate, ValidationError

def must_not_be_blank(value):
    if not value or not value.strip():
        raise ValidationError("Field cannot be blank")

class EmployeeSchema(Schema):
    id = fields.Int(dump_only=True)
    name = fields.Str(required=True, validate=must_not_be_blank)
    email = fields.Email(required=True)
    department = fields.Str(required=True, validate=must_not_be_blank)
    date_joined = fields.Date(required=True)
