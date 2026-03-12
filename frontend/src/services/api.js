import axios from "axios";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
  timeout: 12000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("arogyamitra_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.response?.data?.message ||
      (error.code === "ECONNABORTED" ? "Request timed out." : "Network issue. Please try again.");

    toast.error(message);
    return Promise.reject(error);
  }
);

export default api;
