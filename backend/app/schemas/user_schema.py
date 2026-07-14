from pydantic import BaseModel, EmailStr, Field
from typing import Literal


class UserRegister(BaseModel):
    name: str = Field(
        ...,
        min_length=3,
        max_length=50,
        description="Full Name"
    )

    email: EmailStr

    password: str = Field(
        ...,
        min_length=8,
        max_length=20,
        description="Password"
    )

    role: Literal["buyer", "seller"]

class UserLogin(BaseModel):

    email: EmailStr

    password: str