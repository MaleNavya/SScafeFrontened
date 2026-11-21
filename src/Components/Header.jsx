
import { useState } from "react";
import { Menu, X, Coffee, LogIn } from "lucide-react";
import Swal from "sweetalert2";

import {
  loginUser,
  isLoggedIn,
  logoutUser,
} from "../Services/AuthService";

import "./Header.css";

function Header({ onAuthChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());

  const handleLogin = async () => {
    const result = await Swal.fire({
      title: "Login",
      html: `
        <input
          id="login-email"
          class="swal2-input"
          type="email"
          placeholder="Email"
          autocomplete="email"
        />

        <input
          id="login-password"
          class="swal2-input"
          type="password"
          placeholder="Password"
          autocomplete="current-password"
        />
      `,
      showCancelButton: true,
      confirmButtonText: "Login",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#e87924",
      focusConfirm: false,

      preConfirm: () => {
        const popup = Swal.getPopup();

        const email = popup
          .querySelector("#login-email")
          .value.trim();

        const password = popup
          .querySelector("#login-password")
          .value;

        if (!email || !password) {
          Swal.showValidationMessage(
            "Please enter email and password"
          );
          return false;
        }

        return { email, password };
      },
    });

    if (!result.isConfirmed) return;

    try {
      // Connect to ASP.NET Core API
      await loginUser(
        result.value.email,
        result.value.password
      );

      setLoggedIn(true);

      onAuthChange?.(true);

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome to SSCafe!",
        confirmButtonColor: "#e87924",
      });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text:
          error.response?.data?.message ||
          error.message ||
          "Invalid email or password",
        confirmButtonColor: "#e87924",
      });
    }
  };

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      confirmButtonColor: "#e87924",
    });

    if (!result.isConfirmed) return;

    logoutUser();

    setLoggedIn(false);
    onAuthChange?.(false);

    Swal.fire({
      icon: "success",
      title: "Logged Out",
      text: "You have successfully logged out.",
      confirmButtonColor: "#e87924",
    });
  };

  return (
    <header className="header">

      <a href="/" className="logo">
        <span>SSCafe</span>
        <Coffee size={26} />
      </a>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>

        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>

        <a href="#menu" onClick={() => setMenuOpen(false)}>
          Menu
        </a>

        <a href="#review" onClick={() => setMenuOpen(false)}>
          Review
        </a>

        <a href="#book" onClick={() => setMenuOpen(false)}>
          Book
        </a>
      </nav>

      <div className="header-actions">

        <a href="#book" className="header-button">
          Book A Table
        </a>

        <button
          className="table-button"
          onClick={loggedIn ? handleLogout : handleLogin}
        >
          <LogIn size={16} />

          <span>
            {loggedIn ? "Logout" : "Login"}
          </span>
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>
    </header>
  );
}

export default Header;
