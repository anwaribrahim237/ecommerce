import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  console.log("URL =", config.url);

  if (config.url === "/api/auth/login" || config.url === "/api/auth/register") {
    console.log("Skip Authorization");
    return config;
  }

  const token = localStorage.getItem("token");

  console.log("Token =", token);

  if (token && token !== "undefined" && token !== "null") {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axiosInstance;
