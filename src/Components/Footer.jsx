
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="box-container">

        {/* Our Branches */}
        <div className="box">
          <h3>Our Branches</h3>
          <a href="#india"><i className="fa-solid fa-arrow-right"></i> India</a>
          <a href="#usa"><i className="fa-solid fa-arrow-right"></i> USA</a>
          <a href="#france"><i className="fa-solid fa-arrow-right"></i> France</a>
          <a href="#africa"><i className="fa-solid fa-arrow-right"></i> Africa</a>
          <a href="#japan"><i className="fa-solid fa-arrow-right"></i> Japan</a>
        </div>

        {/* Quick Links */}
        <div className="box">
          <h3>Quick Links</h3>
          <a href="#home"><i className="fa-solid fa-arrow-right"></i> Home</a>
          <a href="#about"><i className="fa-solid fa-arrow-right"></i> About</a>
          <a href="#menu"><i className="fa-solid fa-arrow-right"></i> Menu</a>
          <a href="#review"><i className="fa-solid fa-arrow-right"></i> Review</a>
          <a href="#book"><i className="fa-solid fa-arrow-right"></i> Book</a>
        </div>

        {/* Contact Info */}
        <div className="box">
          <h3>Contact Info</h3>
          <a href="tel:+1234567890"><i className="fa-solid fa-phone"></i> +123-456-7890</a>
          <a href="tel:+1112223333"><i className="fa-solid fa-phone"></i> +111-222-3333</a>
          <a href="mailto:Coffee@Gmail.Com"><i className="fa-solid fa-envelope"></i> Coffee@Gmail.Com</a>
          <a href="#location"><i className="fa-solid fa-envelope"></i> Perú, Lima</a>
        </div>

        {/* Social Links */}
        <div className="box">
          <h3>Contact Info</h3>
          <a href="#facebook"><i className="fa-brands fa-facebook-f"></i> Facebook</a>
          <a href="#twitter"><i className="fa-brands fa-twitter"></i> Twitter</a>
          <a href="#instagram"><i className="fa-brands fa-instagram"></i> Instagram</a>
          <a href="#linkedin"><i className="fa-brands fa-linkedin"></i> Linkedin</a>
          <a href="#twitter2"><i className="fa-brands fa-twitter"></i> Twitter</a>
        </div>

      </div>

      {/* Copyright */}
      <div className="credit">
        Created By <span>Mr. Web Designer</span> | All Rights Reserved
      </div>

    </footer>
  )
};

export default Footer;
