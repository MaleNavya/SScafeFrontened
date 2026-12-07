
import React, { useEffect, useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import Swal from "sweetalert2";

import "./Review.css";

// ASP.NET CORE API URL
const API_URL = "http://localhost:5000/gateway/menu/Review";

function Review({ isLoggedIn }) {

  const [reviews, setReviews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    userName: "",
    userImagePath: "",
    comment: "",
    rating: 5,
  });

  // ===============================
  // CHECK LOGIN / LOGOUT STATUS
  // ===============================
  useEffect(() => {

    if (!isLoggedIn) {
      setShowForm(false);
      setEditId(null);
    }

  }, [isLoggedIn]);

  // ===============================
  // GET ALL REVIEWS
  // ===============================
  const fetchReviews = async () => {

    try {

      setLoading(true);

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`GET Error: ${response.status}`);
      }

      const data = await response.json();

      setReviews(Array.isArray(data) ? data : []);

    } catch (error) {

      console.error("Fetch Reviews Error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to Load Reviews!",
        text: error.message,
        confirmButtonText: "OK",
        confirmButtonColor: "#d33",
      });

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // ===============================
  // RESET FORM
  // ===============================
  const resetForm = () => {

    setFormData({
      userName: "",
      userImagePath: "",
      comment: "",
      rating: 5,
    });

  };

  // ===============================
  // HANDLE INPUT CHANGE
  // ===============================
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" ? Number(value) : value,
    }));

  };

  // ===============================
  // OPEN ADD FORM
  // ===============================
  const handleAdd = () => {

    if (!isLoggedIn) {

      Swal.fire({
        icon: "warning",
        title: "Login Required!",
        text: "Please login to add a review.",
        confirmButtonColor: "#e67e22",
      });

      return;
    }

    setEditId(null);

    resetForm();

    setShowForm(true);

  };

  // ===============================
  // OPEN EDIT FORM
  // ===============================
  const handleEdit = (review) => {

    if (!isLoggedIn) {

      Swal.fire({
        icon: "warning",
        title: "Login Required!",
        text: "Please login to edit a review.",
        confirmButtonColor: "#e67e22",
      });

      return;
    }

    setEditId(review.id);

    setFormData({
      userName: review.userName ?? "",
      userImagePath: review.userImagePath ?? "",
      comment: review.comment ?? "",
      rating: review.rating ?? 5,
    });

    setShowForm(true);

  };

  // ===============================
  // ADD / UPDATE REVIEW
  // ===============================
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!isLoggedIn) {

      Swal.fire({
        icon: "warning",
        title: "Login Required!",
        text: "Please login first!",
        confirmButtonColor: "#e67e22",
      });

      return;
    }

    const reviewData = {
      userName: formData.userName.trim(),
      userImagePath: formData.userImagePath.trim(),
      comment: formData.comment.trim(),
      rating: Number(formData.rating),
    };

    try {

      setSaving(true);

      console.log("Sending Data:", reviewData);

      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL;

      const token = localStorage.getItem("token");

      const response = await fetch(url, {

        method: editId ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(token && {
            Authorization: `Bearer ${token}`,
          }),
        },

        body: JSON.stringify(reviewData),

      });

      const responseText = await response.text();

      console.log("API Status:", response.status);
      console.log("API Response:", responseText);

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {

        throw new Error(
          result?.message ||
          result?.title ||
          result?.detail ||
          `Server Error: ${response.status}`
        );

      }

      // SUCCESS POPUP
      await Swal.fire({

        icon: "success",

        title: editId
          ? "Review Updated!"
          : "Review Added Successfully!",

        text: result?.message ||
          (editId
            ? "Your review has been updated successfully."
            : "Thank you! Your review has been added successfully."),

        confirmButtonText: "Great!",

        confirmButtonColor: "#28a745",

      });

      setShowForm(false);

      setEditId(null);

      resetForm();

      await fetchReviews();

    } catch (error) {

      console.error("Save Review Error:", error);

      // ERROR POPUP
      Swal.fire({

        icon: "error",

        title: "Operation Failed!",

        text: error.message ||
          "Something went wrong. Please try again.",

        confirmButtonText: "Try Again",

        confirmButtonColor: "#d33",

      });

    } finally {

      setSaving(false);

    }

  };

  // ===============================
  // DELETE REVIEW
  // ===============================
  const handleDelete = async (id) => {

    if (!isLoggedIn) {

      Swal.fire({
        icon: "warning",
        title: "Login Required!",
        text: "Please login first!",
        confirmButtonColor: "#e67e22",
      });

      return;
    }

    // SWEETALERT DELETE CONFIRMATION
    const confirmDelete = await Swal.fire({

      icon: "warning",

      title: "Are you sure?",

      text: "Do you really want to delete this review?",

      showCancelButton: true,

      confirmButtonText: "Yes, Delete It!",

      cancelButtonText: "Cancel",

      confirmButtonColor: "#d33",

      cancelButtonColor: "#6c757d",

      reverseButtons: true,

    });

    if (!confirmDelete.isConfirmed) return;

    try {

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/${id}`, {

        method: "DELETE",

        headers: {
          Accept: "application/json",
          ...(token && {
            Authorization: `Bearer ${token}`,
          }),
        },

      });

      const responseText = await response.text();

      console.log("Delete Response:", responseText);

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {

        throw new Error(
          result?.message ||
          result?.title ||
          result?.detail ||
          `Delete Error: ${response.status}`
        );

      }

      // DELETE SUCCESS POPUP
      await Swal.fire({

        icon: "success",

        title: "Deleted Successfully!",

        text: result?.message ||
          "The review has been deleted successfully.",

        confirmButtonText: "OK",

        confirmButtonColor: "#28a745",

      });

      await fetchReviews();

      setCurrentIndex(0);

    } catch (error) {

      console.error("Delete Review Error:", error);

      // DELETE ERROR POPUP
      Swal.fire({

        icon: "error",

        title: "Delete Failed!",

        text: error.message,

        confirmButtonText: "OK",

        confirmButtonColor: "#d33",

      });

    }

  };

  // ===============================
  // DISPLAY TWO REVIEWS
  // ===============================
  const visibleReviews = reviews.length > 0
    ? [
        reviews[currentIndex % reviews.length],

        ...(reviews.length > 1
          ? [reviews[(currentIndex + 1) % reviews.length]]
          : []),

      ]
    : [];

  // ===============================
  // FRONTEND DESIGN
  // ===============================
  return (

    <section className="reviews" id="review">

      {/* HEADING */}

      <h1 className="heading">

        REVIEWS

        <span>What People Says</span>

      </h1>

      {/* ADD REVIEW BUTTON */}

      {isLoggedIn && (

        <div className="review-add-container">

          <button
            type="button"
            className="review-add-btn"
            onClick={handleAdd}
            title="Add Review"
          >

            <Plus size={20} />

            Add Review

          </button>

        </div>

      )}

      {/* REVIEW ITEMS */}

      {loading ? (

        <p className="review-message">
          Loading reviews...
        </p>

      ) : (

        <>

          {reviews.length === 0 ? (

            <p className="review-message">
              No reviews available.
            </p>

          ) : (

            <>

              <div className="review-container">

                {visibleReviews.map((review, index) => (

                  <div
                    className="review-card"
                    key={`${review.id}-${index}`}
                  >

                    {/* EDIT AND DELETE ICONS */}

                    {isLoggedIn && (

                      <div className="review-actions">

                        <button
                          type="button"
                          className="review-edit-btn"
                          onClick={() => handleEdit(review)}
                          title="Edit Review"
                        >

                          <Pencil size={18} />

                        </button>

                        <button
                          type="button"
                          className="review-delete-btn"
                          onClick={() => handleDelete(review.id)}
                          title="Delete Review"
                        >

                          <Trash2 size={18} />

                        </button>

                      </div>

                    )}

                    {/* QUOTE */}

                    <span className="quote quote-left">
                      “
                    </span>

                    {/* USER IMAGE */}

                    <img
                      src={
                        review.userImagePath ||
                        "https://via.placeholder.com/100"
                      }
                      alt={review.userName}
                      className="customer-img"
                    />

                    {/* RATING */}

                    <div className="stars">

                      {"★".repeat(
                        Math.min(5, Math.max(0, review.rating || 0))
                      )}

                      {"☆".repeat(
                        5 - Math.min(5, Math.max(0, review.rating || 0))
                      )}

                    </div>

                    {/* COMMENT */}

                    <p>{review.comment}</p>

                    {/* USER NAME */}

                    <h3>{review.userName}</h3>

                    <div className="customer-title">
                      Satisfied Client
                    </div>

                    <span className="quote quote-right">
                      ”
                    </span>

                  </div>

                ))}

              </div>

              {/* PAGINATION */}

              <div className="review-pagination">

                {reviews.map((review, index) => (

                  <span
                    key={review.id}
                    className={
                      currentIndex === index ? "active" : ""
                    }
                    onClick={() => setCurrentIndex(index)}
                  />

                ))}

              </div>

            </>

          )}

        </>

      )}

      {/* ADD / EDIT POPUP */}

      {showForm && isLoggedIn && (

        <div className="review-modal-overlay">

          <div className="review-modal">

            {/* MODAL HEADER */}

            <div className="modal-header">

              <h2>

                {editId
                  ? "Edit Review"
                  : "Add Review"}

              </h2>

              <button
                type="button"
                className="review-modal-close"
                onClick={() => setShowForm(false)}
              >

                <X size={22} />

              </button>

            </div>

            {/* REVIEW FORM */}

            <form onSubmit={handleSubmit}>

              <label>User Name</label>

              <input
                type="text"
                name="userName"
                placeholder="Enter user name"
                value={formData.userName}
                onChange={handleChange}
                required
              />

              <label>User Image URL</label>

              <input
                type="text"
                name="userImagePath"
                placeholder="Enter image URL"
                value={formData.userImagePath}
                onChange={handleChange}
              />

              <label>Comment</label>

              <textarea
                name="comment"
                placeholder="Write your review..."
                value={formData.comment}
                onChange={handleChange}
                required
              />

              <label>Rating</label>

              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                required
              >

                {[1, 2, 3, 4, 5].map((rating) => (

                  <option key={rating} value={rating}>

                    {rating} Star{rating > 1 ? "s" : ""}

                  </option>

                ))}

              </select>

              {/* SAVE BUTTON */}

              <button
                type="submit"
                className="review-submit-btn"
                disabled={saving}
              >

                {saving
                  ? "Saving..."
                  : editId
                    ? "Update Review"
                    : "Add Review"}

              </button>

            </form>

          </div>

        </div>

      )}

    </section>

  );

}

export default Review;
