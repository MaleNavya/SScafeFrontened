import React, { useState } from 'react';
import './Booking.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name || 'Guest'}! Your table request has been sent.`);
    setFormData({ name: '', email: '', number: '', message: '' });
  };

  return (
    <section className="book" id="book">
      {/* Layered Heading */}
      <h1 className="heading">
        BOOKING <span>Reserve A Table</span>
      </h1>

      {/* Hand-Drawn Form Container */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="box"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="box"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="number"
          placeholder="Number"
          className="box"
          value={formData.number}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Message"
          className="box"
          rows="5"
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit" className="btn">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Booking;
