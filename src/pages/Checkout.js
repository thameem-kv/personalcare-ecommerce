import React, { useState } from "react";
import "../styles/checkout.css";

const Checkout = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    payment: "cod",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `✅ Order placed successfully!\n\nName: ${formData.name}\nEmail: ${formData.email}\nPayment: ${formData.payment}`
    );
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          value={formData.address}
          onChange={handleChange}
          required
        ></textarea>

        <select
          name="payment"
          value={formData.payment}
          onChange={handleChange}
        >
          <option value="cod">Cash on Delivery</option>
          <option value="card">Credit / Debit Card</option>
          <option value="upi">UPI</option>
        </select>

        <button type="submit" className="checkout-btn">
          Place Order
        </button>
      </form>
    </div>
  );
};


export default Checkout;