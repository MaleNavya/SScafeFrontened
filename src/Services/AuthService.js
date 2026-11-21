
import axios from "axios";

const API_URL = "http://localhost:5197/api/Auth";

export const loginUser = async (email, password) => {
  try {
    const formattedEmail = email.trim();

    if (!formattedEmail || !password) {
      throw new Error("Please enter email and password");
    }

    const response = await axios.post(
      `${API_URL}/login`,
      {
        email: formattedEmail,
        password: password,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const result = response.data;
    const user = result.data || result;

    const token = user.token || result.token;

    if (!token) {
      throw new Error(
        result.message || "Token not received from backend"
      );
    }

    localStorage.setItem("token", token);
    localStorage.setItem(
      "username",
      user.name || formattedEmail
    );

    return user;

  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

export const isLoggedIn = () => {
  return Boolean(localStorage.getItem("token"));
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};
