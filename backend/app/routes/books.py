# Book routes for listing, filtering, sorting, pagination, and adding books.
from datetime import datetime
from typing import Optional

from bson import ObjectId
from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
    HTTPException,
    Depends,
    Request,
    Query,
)
from pymongo import ASCENDING, DESCENDING

# MongoDB connection.
from app.database.db import db

# Verify JWT and get current user.
from app.middleware.auth import get_current_user

# Helper to save the uploaded book image.
from app.utils.file_handler import save_image

router = APIRouter(
    prefix="/books",
    tags=["Books"]
)

@router.get("/")
def get_books(
    request: Request,
    search: Optional[str] = Query(None, description="Search by title or author"),
    category: Optional[str] = Query(None, description="Filter by category"),
    sort: str = Query("latest", description="Sort order"),
    page: int = Query(1, ge=1),
    limit: int = Query(6, ge=1, le=50),
):
    query = {}

    if category and category != "All":
        query["category"] = category

    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"author": {"$regex": search, "$options": "i"}},
        ]

    sort_map = {
        "latest": [("created_at", DESCENDING)],
        "price_low": [("price", ASCENDING)],
        "price_high": [("price", DESCENDING)],
        "az": [("title", ASCENDING)],
    }
    sort_order = sort_map.get(sort, [("created_at", DESCENDING)])

    total = db.books.count_documents(query)
    total_pages = (total + limit - 1) // limit if total > 0 else 1
    skip = (page - 1) * limit

    books_cursor = (
        db.books.find(query)
        .sort(sort_order)
        .skip(skip)
        .limit(limit)
    )

    books = []
    for book in books_cursor:
        book["_id"] = str(book["_id"])
        if "image" in book:
            image_path = book["image"].replace("\\", "/")
            book["image"] = f"{request.base_url}{image_path}"
        books.append(book)

    return {
        "books": books,
        "total": total,
        "page": page,
        "total_pages": total_pages,
    }

@router.get("/{book_id}")
def get_book(book_id: str, request: Request):

    book = db.books.find_one({"_id": ObjectId(book_id)})

    if not book:
        raise HTTPException(
            status_code=404,
            detail="Book not found"
        )

    book["_id"] = str(book["_id"])

    if "image" in book:
        image_path = book["image"].replace("\\", "/")
        book["image"] = f"{request.base_url}{image_path}"

    return book



@router.post("/add")
def add_book(

    title: str = Form(...),

    author: str = Form(...),

    category: str = Form(...),

    price: float = Form(...),

    quantity: int = Form(...),

    description: str = Form(...),

    image: UploadFile = File(...),
    publisher: str = Form(...),

    language: str = Form(...),

    edition: str = Form(...),

    current_user=Depends(get_current_user)

):

    if current_user["role"] != "seller":
        raise HTTPException(
            status_code=403,
            detail="Only Sellers Can Add Books"
        )

    # Save the uploaded file and get its local path.
    image_path = save_image(image)

    book = {
        "title": title,
        "author": author,
        "category": category,
        "publisher": publisher,
        "language": language,
        "edition": edition,
        "price": price,
        "quantity": quantity,
        "description": description,
        "image": image_path,
        "seller_email": current_user["email"],
        "created_at": datetime.utcnow()
    }

    result = db.books.insert_one(book)

    return {

        "message": "Book Added Successfully",

        "book_id": str(result.inserted_id),

        "image": image_path

    }