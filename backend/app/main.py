# FastAPI is used to create the backend API.
# Depends is used to declare dependencies for route handlers.
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

# Database connection object for MongoDB.
from app.database.db import db

# Dependency that verifies JWT tokens and returns current user data.
from app.middleware.auth import get_current_user

# Import routers for authentication and book routes.
from app.routes.auth import router as auth_router
from app.routes.books import router as books_router
from app.routes.cart import router as cart_router
from app.routes.orders import router as orders_router

# Serve static files such as uploaded images.
from fastapi.staticfiles import StaticFiles
from app.routes.wishlist import router as wishlist_router
from app.routes.seller import router as seller_router



# =====================================
# Create FastAPI App
# =====================================

app = FastAPI(
    title="BookStore API",
    version="1.0.0",
    description="Backend API for the BookStore E-Commerce Application"
)


# =====================================
# CORS Configuration
# =====================================

# Allow the React frontend running on localhost:5173 to make API calls.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================
# Include Routers
# =====================================

# Register auth and book endpoints with the app.
app.include_router(auth_router)
app.include_router(books_router)
app.include_router(cart_router)
app.include_router(orders_router)
app.include_router(wishlist_router)
app.include_router(seller_router)
# Serve uploaded image files at /uploads.
app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)

# =====================================
# Home Route
# =====================================

@app.get("/", tags=["Home"])
def home():
    return {
        "message": "BookStore API Running Successfully"
    }


# =====================================
# Database Test Route
# =====================================

@app.get("/test-db", tags=["Database"])
def test_database():

    collections = db.list_collection_names()

    return {
        "database": "Connected Successfully",
        "database_name": db.name,
        "collections": collections
    }


# =====================================
# Protected Profile Route
# =====================================

@app.get("/profile", tags=["User"])
def profile(current_user=Depends(get_current_user)):

    return {
        "logged_in_user": current_user
    }