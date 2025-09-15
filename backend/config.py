import os
from dotenv import load_dotenv
load_dotenv()

class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "postgresql://postgres:postgres@db:5432/employees_db"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = os.getenv("SECRET_KEY", "mohd-nafees-786-92-secred-key") # for sec key
    API_KEY = os.getenv("API_KEY", "mohd-nafees-786-92-api-key")  # for api key
