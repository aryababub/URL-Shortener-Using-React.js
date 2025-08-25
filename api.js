import axios from "axios";

// Replace with your actual backend API URL
const BASE_URL = "https://your-backend-api.com";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Optional helper functions
export const addUrl = (data) => api.post("/add-url", data);
export const getUrls = () => api.get("/urls");
export const deleteUrl = (id) => api.delete(`/urls/${id}`);
