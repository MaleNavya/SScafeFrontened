
import { useState } from "react";

import Header from "../Components/Header";
import Home from "./Home";
import About from "./About";
import Menu from "./CoffeeMenu";
import Review from "./Review";
import Booking from "./Booking";
import Footer from "../Components/Footer";

import "./Layout.css";

function Layout() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem("token"))
  );

  // Receive login/logout changes from Header
  const handleAuthChange = (status) => {
    setIsLoggedIn(status);
  };

  return (
    <div className="layout">
      <Header onAuthChange={handleAuthChange} />

      <main>
        <Home isLoggedIn={isLoggedIn} />
        <About isLoggedIn={isLoggedIn} />
        <Menu isLoggedIn={isLoggedIn} />
        <Review isLoggedIn={isLoggedIn} />
        <Booking />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
