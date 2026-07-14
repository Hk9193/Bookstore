from pydantic import BaseModel

class BookCreate(BaseModel):

    title: str
    author: str
    category: str

    publisher: str
    language: str
    edition: str

    price: float
    quantity: int

    description: str