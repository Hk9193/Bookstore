# Import the function that loads environment variables from a .env file.
from dotenv import load_dotenv

# Import the os module to read environment variables.
import os

# Load values from .env into the process environment.
load_dotenv()

# MongoDB connection string stored in .env.
MONGO_URI = os.getenv("MONGO_URI")

# Database name to use for the app.
DATABASE_NAME = os.getenv("DATABASE_NAME")

SECRET_KEY = os.getenv("SECRET_KEY")

ALGORITHM = os.getenv("ALGORITHM")

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES")
)