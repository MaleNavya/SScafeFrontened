
import axios from "axios";

// Backend API Base URL
export const API_URL = "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

// LOGIN API
export const loginUser = async (email, password) => {
  try {
    const formattedEmail = email.trim();

    // Validate input
    if (!formattedEmail || !password) {
      throw new Error("Please enter email and password");
    }

    // Call backend login endpoint
    const response = await api.post(
      "/gateway/user/Auth/login",
      {
        email: formattedEmail,
        password: password,
      }
    );

    const result = response.data;

    // Extract user data
    const user = result.data || result;

    // Extract authentication token
    const token =
      user.token ||
      user.accessToken ||
      result.token ||
      result.accessToken;

    if (!token) {
      throw new Error(
        result.message || "Token not received from backend"
      );
    }

    // Store authentication details
    localStorage.setItem("token", token);

    localStorage.setItem(
      "username",
      user.name || formattedEmail
    );

    return user;

  } catch (error) {
    console.error(
      "Login Error:",
      error.response?.data || error
    );

    if (error.response) {
      throw new Error(
        error.response.data?.message ||
        error.response.data?.title ||
        `Server error: ${error.response.status}`
      );
    }

    if (error.code === "ERR_NETWORK") {
      throw new Error(
        "Cannot connect to backend. Please check your server."
      );
    }

    throw error;
  }
};

// CHECK LOGIN STATUS
export const isLoggedIn = () => {
  return Boolean(localStorage.getItem("token"));
};

// LOGOUT USER
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};

// DEFAULT AXIOS INSTANCE
export default api;
