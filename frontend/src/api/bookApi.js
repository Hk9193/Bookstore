import api from "./axios";

export const addBook = (formData, token) => {
  return api.post("/books/add", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getBooks = (params) =>
    api.get("/books", { params });

export const getBookById = (id) => {
  return api.get(`/books/${id}`);
};
