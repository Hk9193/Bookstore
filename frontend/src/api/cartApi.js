import api from "./axios";

export const getCart = () => api.get("/cart");
export const addToCart = (bookId, quantity = 1) => api.post("/cart/add", { book_id: bookId, quantity });
export const updateCartItem = (bookId, quantity) => api.put(`/cart/${bookId}`, { quantity });
export const removeCartItem = (bookId) => api.delete(`/cart/${bookId}`);
export const clearCart = () => api.delete("/cart/clear");
