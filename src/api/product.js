// src/api/products.js
import axios from "axios";

const BASE = "https://dummyjson.com";

export const fetchProducts = async ({ limit = 10, skip = 0, q = "", category = "", delay = 0 }) => {
  // use search endpoint if q present
  let url;
  if (q && q.trim() !== "") {
    url = `${BASE}/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`;
  } else if (category) {
    url = `${BASE}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
  } else {
    url = `${BASE}/products?limit=${limit}&skip=${skip}`;
  }
  if (delay) url += `&delay=${delay}`;
  const { data } = await axios.get(url);
  return data; // { products: [...], total, skip, limit }
};

export const addProduct = async (product) => {
  const { data } = await axios.post(`${BASE}/products/add`, product);
  return data;
};

export const updateProduct = async ({ id, product }) => {
  const { data } = await axios.put(`${BASE}/products/${id}`, product);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await axios.delete(`${BASE}/products/${id}`);
  return data;
};

export const fetchCategories = async () => {
  const { data } = await axios.get(`${BASE}/products/categories`);
  return data; // array of categories
};
