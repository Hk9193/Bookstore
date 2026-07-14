import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// =====================================
// Attach JWT Token Automatically
// =====================================

API.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {

    config.headers.Authorization = `Bearer ${token}`;

  }

  return config;

});


// =====================================
// Seller Dashboard Statistics
// GET /seller/dashboard
// =====================================

export const getSellerDashboard = () => {

  return API.get("/seller/dashboard");

};


// =====================================
// Seller Books
// GET /seller/my-books
// =====================================

export const getSellerBooks = () => {

  return API.get("/seller/my-books");

};


// =====================================
// Delete Book
// DELETE /seller/my-books/{book_id}
// =====================================

export const deleteBook = (bookId) => {

  return API.delete(`/seller/my-books/${bookId}`);

};


// =====================================
// Update Book
// PUT /seller/my-books/{book_id}
// =====================================

export const updateBook = (bookId, data) => {

  return API.put(

    `/seller/my-books/${bookId}`,

    data

  );

};


// =====================================
// Add New Book
// POST /books/add
// Uses FormData (image upload)
// =====================================

export const addBook = (formData) => {

  return API.post(

    "/books/add",

    formData,

    {

      headers: {

        "Content-Type": "multipart/form-data",

      },

    }

  );

};


// =====================================
// Seller Orders
// GET /orders/seller
// =====================================

export const getSellerOrders = () => {

  return API.get("/orders/seller");

};


// =====================================
// Update Order Status
// PATCH /orders/{order_id}/status
// =====================================

export const updateOrderStatus = (

  orderId,

  status

) => {

  return API.patch(

    `/orders/${orderId}/status`,

    {

      status,

    }

  );

};