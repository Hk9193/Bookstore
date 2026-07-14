from datetime import datetime

from bson import ObjectId

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request
)

from app.database.db import db
from app.middleware.auth import get_current_user
from app.schemas.wishlist_schema import WishlistItem

router = APIRouter(
    prefix="/wishlist",
    tags=["Wishlist"]
)


# ============================================
# Add Book To Wishlist
# ============================================

@router.post("/add")
def add_to_wishlist(

    item: WishlistItem,

    current_user=Depends(get_current_user)

):

    # Check whether book exists

    book = db.books.find_one(

        {
            "_id": ObjectId(item.book_id)
        }

    )

    if not book:

        raise HTTPException(

            status_code=404,

            detail="Book not found"

        )

    # Prevent duplicate wishlist items

    existing = db.wishlist.find_one(

        {

            "user_email": current_user["email"],

            "book_id": item.book_id

        }

    )

    if existing:

        return {

            "message": "Already in Wishlist"

        }

    wishlist = {

        "user_email": current_user["email"],

        "book_id": item.book_id,

        "created_at": datetime.utcnow()

    }

    db.wishlist.insert_one(wishlist)

    return {

        "message": "Book Added To Wishlist"

    }


# ============================================
# Get Logged In User Wishlist
# ============================================

@router.get("/")
def get_wishlist(

    request: Request,

    current_user=Depends(get_current_user)

):

    wishlist = list(

        db.wishlist.find(

            {

                "user_email": current_user["email"]

            }

        )

    )

    books = []

    for item in wishlist:

        book = db.books.find_one(

            {

                "_id": ObjectId(item["book_id"])

            }

        )

        if book:

            book["_id"] = str(book["_id"])

            if "image" in book:

                image_path = book["image"].replace("\\", "/")

                book["image"] = (

                    f"{request.base_url}{image_path}"

                )

            books.append(book)

    return books


# ============================================
# Remove Book From Wishlist
# ============================================

@router.delete("/remove/{book_id}")
def remove_from_wishlist(

    book_id: str,

    current_user=Depends(get_current_user)

):

    result = db.wishlist.delete_one(

        {

            "user_email": current_user["email"],

            "book_id": book_id

        }

    )

    if result.deleted_count == 0:

        raise HTTPException(

            status_code=404,

            detail="Book not found in wishlist"

        )

    return {

        "message": "Book Removed Successfully"

    }