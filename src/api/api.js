import axios from "axios";

const api = axios.create({
  baseURL: "/Focus9Api/v2",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = token; // token already has "bearer "
  }

  return config;
});

export default api;
