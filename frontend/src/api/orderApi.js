import api from "./axios";

export const placeOrder = (payload) => api.post("/checkout", payload);
export const getOrders = () => api.get("/orders");
export const getOrderById = (orderId) => api.get(`/orders/${orderId}`);
export const getSellerOrders = () => api.get("/orders/seller");
export const updateOrderStatus = (orderId, status) => api.patch(`/orders/${orderId}/status`, { status });
