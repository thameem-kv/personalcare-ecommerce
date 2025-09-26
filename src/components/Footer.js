import React from "react";
import "./../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">Ummies Care</h2>
        <p>Glow Naturally ✨ — Trusted personal care products for your beauty & wellness.</p>
        
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/products">Shop</a>
          <a href="/cart">Cart</a>
          <a href="/login">Login</a>
        </div>

        <div className="footer-socials">
          <a href="#"><i className="fab fa-watsapp"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
        </div>

        <p className="footer-copy">© {new Date().getFullYear()} PersonalCare. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;