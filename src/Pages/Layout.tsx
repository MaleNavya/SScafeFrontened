
import { useState } from "react";

import Header from "../Components/Header";
import Home from "./Home";
import About from "./About";
import Menu from "./CoffeeMenu";
import Review from "./Review";
import Booking from "./Booking";
import Footer from "../Components/Footer";

import { isLoggedIn } from "../Services/AuthService";

import "./Layout.css";

function Layout() {
  const [loggedIn, setLoggedIn] = useState<boolean>(isLoggedIn());

  return (
    <div className="layout">
      <Header onAuthChange={setLoggedIn} />

      <main>
        <Home isLoggedIn={loggedIn} />
        <About isLoggedIn={loggedIn} />
        <Menu isLoggedIn={loggedIn} />
        <Review isLoggedIn={loggedIn} />
        <Booking />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
