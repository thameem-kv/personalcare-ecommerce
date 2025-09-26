import React from "react";
import { Link } from "react-router-dom";
import "../styles/header.css"

const Header = () => {
  return (
    <header className="navbar">
      <div className="logo">Ummies Care</div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Shop</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;