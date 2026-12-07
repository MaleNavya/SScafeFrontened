
import React, { useState, useEffect } from 'react';

import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
  PlusCircle,
  Edit,
  Trash2
} from 'lucide-react';

import Swal from 'sweetalert2';

import './Booking.css';

const BOOKING_API = 'http://localhost:5000/gateway/menu/BookATable';

const initialFormData = {
  name: '',
  email: '',
  phoneNumber: '',
  message: '',
};

const Booking = () => {

  const [formData, setFormData] = useState(initialFormData);

  const [loading, setLoading] = useState(false);

  // Login status
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem('token')
  );

  // Automatically update login status
  useEffect(() => {

    const checkLoginStatus = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
    };

    window.addEventListener('authChanged', checkLoginStatus);
    window.addEventListener('storage', checkLoginStatus);

    checkLoginStatus();

    return () => {
      window.removeEventListener('authChanged', checkLoginStatus);
      window.removeEventListener('storage', checkLoginStatus);
    };

  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ADD BOOKING API
  const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem('token');

    // LOGIN REQUIRED
    if (!token) {

      setIsLoggedIn(false);

      Swal.fire({
        icon: 'warning',
        title: 'Login Required!',
        text: 'Please login to submit your table booking.',
        confirmButtonText: 'OK',
        confirmButtonColor: '#e67e22',
      });

      return;
    }

    setLoading(true);

    try {

      const response = await fetch(BOOKING_API, {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify(formData),

      });

      const responseText = await response.text();

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {

        console.error('API Status:', response.status);
        console.error('API Response:', result);

        throw new Error(
          result?.message ||
          result?.title ||
          result?.detail ||
          `Booking failed. Status: ${response.status}`
        );
      }

      // SUCCESS ALERT
      Swal.fire({
        icon: 'success',
        title: 'Booking Successful!',
        text: result?.message ||
          'Thank you for choosing us! Your table booking has been submitted successfully. We look forward to serving you!',
        confirmButtonText: 'Great!',
        confirmButtonColor: '#28a745',
      });

      setFormData(initialFormData);

    } catch (error) {

      console.error('Booking error:', error);

      // ERROR ALERT
      Swal.fire({
        icon: 'error',
        title: 'Booking Failed!',
        text: error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
        confirmButtonText: 'Try Again',
        confirmButtonColor: '#d33',
      });

    } finally {

      setLoading(false);

    }
  };

  // ADD
  const handleAdd = () => {

    setFormData(initialFormData);

    Swal.fire({
      icon: 'info',
      title: 'Add Booking',
      text: 'Enter your details to create a new booking.',
      confirmButtonColor: '#e67e22',
    });

  };

  // EDIT
  const handleEdit = () => {

    Swal.fire({
      icon: 'info',
      title: 'Edit Booking',
      text: 'Please select a booking to edit.',
      confirmButtonColor: '#3085d6',
    });

  };

  // DELETE
  const handleDelete = () => {

    Swal.fire({
      icon: 'warning',
      title: 'Delete Booking',
      text: 'Please select a booking to delete.',
      confirmButtonColor: '#d33',
    });

  };

  return (

    <section className="book" id="book">

      <div className="booking-heading">

        <h1 className="heading">
          BOOKING <span>Reserve A Table</span>
        </h1>

      

      </div>

      <form onSubmit={handleSubmit}>

        <div className="input-group">

          <User className="input-icon" />

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="box"
            value={formData.name}
            onChange={handleChange}
            required
          />

        </div>

        <div className="input-group">

          <Mail className="input-icon" />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="box"
            value={formData.email}
            onChange={handleChange}
            required
          />

        </div>

        <div className="input-group">

          <Phone className="input-icon" />

          <input
            type="tel"
            name="phoneNumber"
            placeholder="Number"
            className="box"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />

        </div>

        <div className="input-group">

          <MessageSquare className="input-icon" />

          <textarea
            name="message"
            placeholder="Message"
            className="box"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

        </div>

        <button
          type="submit"
          className="btn"
          disabled={loading}
        >

          {loading ? 'Submitting...' : 'Book A Table'}

          <Send size={18} />

        </button>

      </form>

      {/* ADMIN ICONS - VISIBLE AFTER LOGIN */}

      {isLoggedIn && (

        <div className="admin-actions">

          <button
            type="button"
            className="action-btn add-btn"
            onClick={handleAdd}
            title="Add Booking"
          >

            <PlusCircle size={22} />
            Add

          </button>

          <button
            type="button"
            className="action-btn edit-btn"
            onClick={handleEdit}
            title="Edit Booking"
          >

            <Edit size={22} />
            Edit

          </button>

          <button
            type="button"
            className="action-btn delete-btn"
            onClick={handleDelete}
            title="Delete Booking"
          >

            <Trash2 size={22} />
            Delete

          </button>

        </div>

      )}

    </section>

  );

};

export default Booking;
