# Import datetime to store current date and time.
from datetime import datetime

# Import ObjectId to search MongoDB documents using _id.
from bson import ObjectId

# Import FastAPI classes.
from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request
)

# Import BaseModel to validate request data.
from pydantic import BaseModel

# Import MongoDB database connection.
from app.database.db import db

# Import JWT authentication dependency.
from app.middleware.auth import get_current_user


# Create Cart Router.
# All APIs will start with /cart
router = APIRouter(
    prefix="/cart",
    tags=["Cart"]
)


# =====================================================
# Request Model for Add To Cart API
# =====================================================

class CartItemRequest(BaseModel):

    # Book ID received from frontend.
    book_id: str

    # Quantity of books.
    # Default value is 1.
    quantity: int = 1


# =====================================================
# Request Model for Update Quantity API
# =====================================================

class CartQuantityUpdate(BaseModel):

    # New quantity entered by user.
    quantity: int


# =====================================================
# Convert MongoDB ObjectId into String
# =====================================================

def _serialize_item(item: dict) -> dict:

    # Convert MongoDB document into Python dictionary.
    item = dict(item)

    # Convert MongoDB _id to string.
    item["_id"] = str(item["_id"])

    # Convert book_id to string.
    item["book_id"] = str(item["book_id"])

    # Return updated dictionary.
    return item


# =====================================================
# Convert Image Path into Full URL
# =====================================================

def _resolve_image_url(image: str, request: Request) -> str:

    # If image path is empty.
    if not image:
        return image

    # Replace Windows "\" with "/"
    image = image.replace("\\", "/")

    # If image already contains complete URL.
    if image.startswith("http://") or image.startswith("https://"):
        return image

    # Get request scheme (http/https)
    scheme = request.url.scheme

    # Get server hostname.
    hostname = request.url.hostname

    # Get server port.
    port = request.url.port

    # Create backend root URL.
    root = f"{scheme}://{hostname}{f':{port}' if port else ''}"

    # Return complete image URL.
    return f"{root}/{image.lstrip('/')}"


# =====================================================
# GET CART
# =====================================================

@router.get("/")
def get_cart(

    request: Request,

    # Get logged in user using JWT.
    current_user=Depends(get_current_user)

):

    # Find cart items of logged in user.
    items = list(

        db.carts.find(

            {
                "user_email": current_user["email"]
            }

        ).sort(

            "created_at",

            -1

        )

    )

    # Calculate subtotal.
    subtotal = round(

        sum(

            item["price"] * item["quantity"]

            for item in items

        ),

        2

    )

    # Empty list to store formatted cart items.
    serialized_items = []

    # Loop through every cart item.
    for item in items:

        # Convert ObjectId to string.
        serialized = _serialize_item(item)

        # Convert image path into URL.
        serialized["image"] = _resolve_image_url(

            serialized.get("image", ""),

            request

        )

        # Store updated item.
        serialized_items.append(serialized)

    # Return cart response.
    return {

        "items": serialized_items,

        "count": len(serialized_items),

        "subtotal": subtotal

    }


# =====================================================
# ADD TO CART
# =====================================================

@router.post("/add")
def add_to_cart(

    request: Request,

    # Data received from frontend.
    payload: CartItemRequest,

    # Logged in user.
    current_user=Depends(get_current_user)

):

    # Quantity cannot be less than 1.
    if payload.quantity < 1:

        raise HTTPException(

            status_code=400,

            detail="Quantity must be at least 1"

        )

    # Find book in MongoDB.
    book = db.books.find_one(

        {

            "_id": ObjectId(payload.book_id)

        }

    )

    # Book not found.
    if not book:

        raise HTTPException(

            status_code=404,

            detail="Book not found"

        )

    # Get available stock.
    available_stock = int(

        book.get("quantity", 0)

    )

    # Check stock.
    if available_stock < payload.quantity:

        raise HTTPException(

            status_code=400,

            detail="Not enough stock available"

        )

    # Check if book already exists in cart.
    existing_item = db.carts.find_one(

        {

            "user_email": current_user["email"],

            "book_id": payload.book_id

        }

    )

    # Create complete image URL.
    image_url = _resolve_image_url(

        book.get("image", ""),

        request

    )

    # Book already exists.
    if existing_item:

        # Increase quantity.
        new_quantity = (

            existing_item["quantity"]

            + payload.quantity

        )

        # Check stock again.
        if new_quantity > available_stock:

            raise HTTPException(

                status_code=400,

                detail="Not enough stock available"

            )

        # Update quantity.
        db.carts.update_one(

            {

                "_id": existing_item["_id"]

            },

            {

                "$set": {

                    "quantity": new_quantity,

                    "updated_at": datetime.utcnow()

                }

            }

        )

    # Book not in cart.
    else:

        # Insert new cart document.
        db.carts.insert_one(

            {

                "user_email": current_user["email"],

                "book_id": payload.book_id,

                "title": book["title"],

                "author": book.get("author", ""),

                "price": float(book.get("price", 0)),

                "image": image_url,

                "quantity": payload.quantity,

                "seller_email": book.get("seller_email", ""),

                "created_at": datetime.utcnow(),

                "updated_at": datetime.utcnow()

            }

        )

    # Success response.
    return {

        "message": "Added to cart successfully"

    }


# =====================================================
# UPDATE CART
# =====================================================

@router.put("/{book_id}")
def update_cart_item(

    # Book ID from URL.
    book_id: str,

    # New quantity.
    payload: CartQuantityUpdate,

    current_user=Depends(get_current_user)

):

    # Quantity must be at least 1.
    if payload.quantity < 1:

        raise HTTPException(

            status_code=400,

            detail="Quantity must be at least 1"

        )

    # Find cart item.
    item = db.carts.find_one(

        {

            "user_email": current_user["email"],

            "book_id": book_id

        }

    )

    # Cart item not found.
    if not item:

        raise HTTPException(

            status_code=404,

            detail="Cart item not found"

        )

    # Find original book.
    book = db.books.find_one(

        {

            "_id": ObjectId(book_id)

        }

    )

    # Book deleted.
    if not book:

        raise HTTPException(

            status_code=404,

            detail="Book not found"

        )

    # Check stock.
    if int(book.get("quantity", 0)) < payload.quantity:

        raise HTTPException(

            status_code=400,

            detail="Not enough stock available"

        )

    # Update quantity.
    db.carts.update_one(

        {

            "_id": item["_id"]

        },

        {

            "$set": {

                "quantity": payload.quantity,

                "updated_at": datetime.utcnow()

            }

        }

    )

    # Success response.
    return {

        "message": "Cart updated successfully"

    }


# =====================================================
# REMOVE SINGLE ITEM
# =====================================================

@router.delete("/{book_id}")
def remove_cart_item(

    book_id: str,

    current_user=Depends(get_current_user)

):

    # Delete selected book.
    result = db.carts.delete_one(

        {

            "user_email": current_user["email"],

            "book_id": book_id

        }

    )

    # Nothing deleted.
    if result.deleted_count == 0:

        raise HTTPException(

            status_code=404,

            detail="Cart item not found"

        )

    # Success response.
    return {

        "message": "Item removed from cart"

    }


# =====================================================
# CLEAR ENTIRE CART
# =====================================================

@router.delete("/clear")
def clear_cart(

    current_user=Depends(get_current_user)

):

    # Delete all cart items of logged in user.
    db.carts.delete_many(

        {

            "user_email": current_user["email"]

        }

    )

    # Success response.
    return {

        "message": "Cart cleared"

    }