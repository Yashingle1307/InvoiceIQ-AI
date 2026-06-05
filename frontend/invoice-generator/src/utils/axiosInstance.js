import axios from "axios";
import { BASE_URL } from "./apiPaths";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 80000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("token");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const clearAuthAndRedirectToLogin = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  const onLoginPage =
    window.location.pathname === "/login" ||
    window.location.pathname === "/signup";
  if (!onLoginPage) {
    window.location.href = "/login?session=expired";
  }
};

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        const message = error.response.data?.message || "";
        if (
          message.includes("token failed") ||
          message.includes("no token") ||
          message.includes("Not authorized")
        ) {
          clearAuthAndRedirectToLogin();
        }
      } else if (error.response.status === 500) {
        console.error("Server error. Please try again later.");
      }
    } else if (error.code === "ECONNABORTED") {
      console.error("Request timeout. Please try again.");
    } else if (!error.response) {
      console.error(
        `Cannot reach API at ${BASE_URL}. Check VITE_API_URL and that the backend is running.`
      );
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
