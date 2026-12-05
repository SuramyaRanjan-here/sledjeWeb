import axios from "axios";

const API = axios.create({
  // Toggle between these depending on where you are running your app:
  baseURL: "http://localhost:5000/api", // For local development
  // baseURL: "https://sledjeweb-2.onrender.com/api", // For live production on Render
});

// If you want to attach token for logged-in routes later:
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;