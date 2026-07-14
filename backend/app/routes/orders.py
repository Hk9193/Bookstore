from datetime import datetime

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from app.database.db import db
from app.middleware.auth import get_current_user

router = APIRouter(tags=["Orders"])


class CheckoutRequest(BaseModel):
    shipping_address: str
    phone: str
    payment_method: str = "COD"


class OrderStatusUpdate(BaseModel):
    status: str


def _serialize_order(order: dict) -> dict:
    order = dict(order)
    order["_id"] = str(order["_id"])
    return order


@router.post("/checkout")
def checkout(payload: CheckoutRequest, current_user=Depends(get_current_user)):
    items = list(db.carts.find({"user_email": current_user["email"]}))
    if not items:
        raise HTTPException(status_code=400, detail="Your cart is empty")

    order_items = []
    subtotal = 0.0

    for item in items:
        book = db.books.find_one({"_id": ObjectId(item["book_id"])})
        if not book:
            raise HTTPException(status_code=404, detail=f"Book {item['book_id']} no longer exists")

        available_stock = int(book.get("quantity", 0))
        if available_stock < item["quantity"]:
            raise HTTPException(status_code=400, detail=f"Not enough stock for {book['title']}")

        order_items.append(
            {
                "book_id": item["book_id"],
                "title": item["title"],
                "author": item.get("author", ""),
                "price": float(item["price"]),
                "quantity": item["quantity"],
                "seller_email": item.get("seller_email", ""),
                "image": item.get("image", ""),
            }
        )
        subtotal += float(item["price"]) * item["quantity"]

    for item in order_items:
        db.books.update_one(
            {"_id": ObjectId(item["book_id"])},
            {"$inc": {"quantity": -item["quantity"]}},
        )

    order = {
        "user_email": current_user["email"],
        "items": order_items,
        "shipping_address": payload.shipping_address,
        "phone": payload.phone,
        "payment_method": payload.payment_method,
        "status": "placed",
        "total": round(subtotal, 2),
        "created_at": datetime.utcnow(),
    }

    result = db.orders.insert_one(order)
    db.carts.delete_many({"user_email": current_user["email"]})

    return {
        "message": "Order placed successfully",
        "order_id": str(result.inserted_id),
        "order": _serialize_order({**order, "_id": result.inserted_id}),
    }


@router.get("/orders")
def get_orders(current_user=Depends(get_current_user)):
    orders = list(
        db.orders.find({"user_email": current_user["email"]}).sort("created_at", -1)
    )
    return {"orders": [_serialize_order(order) for order in orders]}


@router.get("/orders/{order_id}")
def get_order(order_id: str, current_user=Depends(get_current_user)):
    order = db.orders.find_one({"_id": ObjectId(order_id)})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    if order["user_email"] != current_user["email"] and current_user["role"] != "seller":
        raise HTTPException(status_code=403, detail="Not authorized")

    return {"order": _serialize_order(order)}


@router.get("/orders/seller")
def get_seller_orders(current_user=Depends(get_current_user)):
    if current_user["role"] != "seller":
        raise HTTPException(status_code=403, detail="Only sellers can view seller orders")

    orders = list(db.orders.find({}).sort("created_at", -1))
    seller_orders = [
        order
        for order in orders
        if any(item.get("seller_email") == current_user["email"] for item in order.get("items", []))
    ]

    return {"orders": [_serialize_order(order) for order in seller_orders]}


@router.patch("/orders/{order_id}/status")
def update_order_status(
    order_id: str,
    payload: OrderStatusUpdate,
    current_user=Depends(get_current_user),
):
    if current_user["role"] != "seller":
        raise HTTPException(status_code=403, detail="Only sellers can update order status")

    order = db.orders.find_one({"_id": ObjectId(order_id)})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    if not any(item.get("seller_email") == current_user["email"] for item in order.get("items", [])):
        raise HTTPException(status_code=403, detail="Not authorized")

    db.orders.update_one({"_id": ObjectId(order_id)}, {"$set": {"status": payload.status}})

    return {"message": "Order status updated"}
