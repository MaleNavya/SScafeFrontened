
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

// API response types
interface UserData {
  token?: string;
  accessToken?: string;
  name?: string;
  [key: string]: unknown;
}

interface LoginResponse {
  data?: UserData;
  token?: string;
  accessToken?: string;
  message?: string;
}

interface ErrorResponse {
  message?: string;
  title?: string;
}

// LOGIN API
export const loginUser = async (
  email: string,
  password: string
): Promise<UserData> => {
  try {
    const formattedEmail = email.trim();

    // Validate input
    if (!formattedEmail || !password) {
      throw new Error("Please enter email and password");
    }

    // Call backend login endpoint
    const response = await api.post<LoginResponse>(
      "/gateway/user/Auth/login",
      {
        email: formattedEmail,
        password: password,
      }
    );

    const result = response.data;

    // Extract user data
    const user: UserData =
  result.data && typeof result.data === "object"
    ? result.data
    : result as UserData;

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

  } catch (error: unknown) {
    console.error("Login Error:", error);

    if (axios.isAxiosError<ErrorResponse>(error)) {
      console.error(
        "Backend Error:",
        error.response?.data || error.message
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
    }

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("An unexpected login error occurred");
  }
};

// CHECK LOGIN STATUS
export const isLoggedIn = (): boolean => {
  return Boolean(localStorage.getItem("token"));
};

// LOGOUT USER
export const logoutUser = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};

// DEFAULT AXIOS INSTANCE
export default api;
