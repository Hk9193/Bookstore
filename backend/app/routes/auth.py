# Authentication routes for registering and logging in users.
from datetime import datetime

from fastapi import APIRouter, HTTPException

# Input validation models for registration and login.
from app.schemas.user_schema import UserRegister
from app.schemas.user_schema import UserLogin

# Database connection.
from app.database.db import db

# Authentication helpers for password hashing and token creation.
from app.services.auth_service import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/register")
def register_user(user: UserRegister):

    # Check if email already exists
    existing_user = db.users.find_one(
        {"email": user.email}
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Create user document and hash the password before saving.
    new_user = {
        "name": user.name,
        "email": user.email,
        "password": hash_password(user.password),
        "role": user.role,
        "is_verified": False,
        "created_at": datetime.utcnow()
    }

    # Insert into MongoDB
    db.users.insert_one(new_user)

    return {
        "message": "User Registered Successfully"
    }

@router.post("/login")
def login_user(user: UserLogin):

    db_user = db.users.find_one(
        {"email": user.email}
    )

    if not db_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Verify the entered password against the stored hash.
    if not verify_password(
        user.password,
        db_user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid Password"
        )

    # Create a JWT token with the user's email and role.
    token = create_access_token(
        {
            "email": db_user["email"],
            "role": db_user["role"]
        }
    )

    return {

        "message": "Login Successful",

        "access_token": token,

        "token_type": "bearer",

        "user": {

            "name": db_user["name"],

            "email": db_user["email"],

            "role": db_user["role"]

        }

    }