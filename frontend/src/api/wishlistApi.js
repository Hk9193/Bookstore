import axios from "axios";

const API = "http://127.0.0.1:8000";

const getToken = () => localStorage.getItem("token");

// Get Wishlist
export const getWishlist = () => {

  return axios.get(`${API}/wishlist`, {

    headers: {
      Authorization: `Bearer ${getToken()}`
    }

  });

};

// Add Wishlist
export const addWishlist = (bookId) => {

  return axios.post(

    `${API}/wishlist/add`,

    {
      book_id: bookId
    },

    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }

  );

};

// Remove Wishlist
export const removeWishlist = (bookId) => {

  return axios.delete(

    `${API}/wishlist/remove/${bookId}`,

    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }

  );

};