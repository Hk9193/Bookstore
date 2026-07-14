from fastapi import APIRouter, Depends, HTTPException, Request
from bson import ObjectId

from app.database.db import db
from app.middleware.auth import get_current_user

router = APIRouter(
    prefix="/seller",
    tags=["Seller"]
)


# ==========================================
# Seller Dashboard Statistics
# ==========================================

@router.get("/dashboard")
def seller_dashboard(current_user=Depends(get_current_user)):

    if current_user["role"] != "seller":
        raise HTTPException(
            status_code=403,
            detail="Only sellers can access this."
        )

    seller_email = current_user["email"]

    # -----------------------------
    # Total Books
    # -----------------------------

    total_books = db.books.count_documents(
        {
            "seller_email": seller_email
        }
    )

    # -----------------------------
    # Seller Orders
    # -----------------------------

    orders = list(db.orders.find())

    total_orders = 0

    pending_orders = 0

    revenue = 0

    for order in orders:

        seller_items = [

            item

            for item in order.get("items", [])

            if item.get("seller_email") == seller_email

        ]

        if seller_items:

            total_orders += 1

            if order.get("status") == "placed":

                pending_orders += 1

            for item in seller_items:

                revenue += (

                    float(item["price"])

                    * int(item["quantity"])

                )

    return {

        "total_books": total_books,

        "total_orders": total_orders,

        "pending_orders": pending_orders,

        "revenue": round(revenue, 2)

    }


# ==========================================
# Seller Books
# ==========================================

@router.get("/my-books")
def my_books(

    request: Request,

    current_user=Depends(get_current_user)

):

    if current_user["role"] != "seller":

        raise HTTPException(

            status_code=403,

            detail="Only sellers can access this."

        )

    books = list(

        db.books.find(

            {

                "seller_email": current_user["email"]

            }

        ).sort("created_at", -1)

    )

    for book in books:

        book["_id"] = str(book["_id"])

        if "image" in book:

            image_path = book["image"].replace("\\", "/")

            book["image"] = (

                f"{request.base_url}{image_path}"

            )

    return {

        "books": books

    }


# ==========================================
# Delete Book
# ==========================================

@router.delete("/my-books/{book_id}")
def delete_book(

    book_id: str,

    current_user=Depends(get_current_user)

):

    if current_user["role"] != "seller":

        raise HTTPException(

            status_code=403,

            detail="Only sellers can delete books."

        )

    book = db.books.find_one(

        {

            "_id": ObjectId(book_id)

        }

    )

    if not book:

        raise HTTPException(

            status_code=404,

            detail="Book not found"

        )

    if book["seller_email"] != current_user["email"]:

        raise HTTPException(

            status_code=403,

            detail="Not authorized"

        )

    db.books.delete_one(

        {

            "_id": ObjectId(book_id)

        }

    )

    return {

        "message": "Book deleted successfully"

    }


# ==========================================
# Update Book
# ==========================================

@router.put("/my-books/{book_id}")
def update_book(

    book_id: str,

    payload: dict,

    current_user=Depends(get_current_user)

):

    if current_user["role"] != "seller":

        raise HTTPException(

            status_code=403,

            detail="Only sellers can update books."

        )

    book = db.books.find_one(

        {

            "_id": ObjectId(book_id)

        }

    )

    if not book:

        raise HTTPException(

            status_code=404,

            detail="Book not found"

        )

    if book["seller_email"] != current_user["email"]:

        raise HTTPException(

            status_code=403,

            detail="Not authorized"

        )

    allowed_fields = [

        "title",

        "author",

        "category",

        "publisher",

        "language",

        "edition",

        "price",

        "quantity",

        "description",

    ]

    update_data = {

        key: value

        for key, value in payload.items()

        if key in allowed_fields

    }

    db.books.update_one(

        {

            "_id": ObjectId(book_id)

        },

        {

            "$set": update_data

        }

    )

    return {

        "message": "Book updated successfully"

    }