# Initialize the MongoDB client and expose the database.
from pymongo import MongoClient

from app.config.settings import (
    MONGO_URI,
    DATABASE_NAME
)

# Connect to MongoDB using the URI from the environment.
client = MongoClient(MONGO_URI)

# Get the configured database by name.
db = client[DATABASE_NAME]