
import React, { useEffect, useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import Swal from "sweetalert2";

import "./CoffeeMenu.css";

// ASP.NET CORE API URL
const API_URL = "http://localhost:5000/gateway/menu/Menu";

const initialFormData = {
  title: "",
  description: "",
  price: "",
  image: "",
};

function CoffeeMenu({ isLoggedIn }) {

  const [menuItems, setMenuItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState(initialFormData);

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
  // GET ALL MENU ITEMS
  // ===============================
  const fetchMenus = async () => {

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

      const formattedData = (
        Array.isArray(data) ? data : []
      ).map((item) => ({
        id: item.id,
        title: item.name,
        description: item.description,
        price: item.price,
        image: item.imageUrl,
      }));

      setMenuItems(formattedData);

    } catch (error) {

      console.error("Fetch Menu Error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to Load Menu!",
        text: error.message,
        confirmButtonText: "OK",
        confirmButtonColor: "#d33",
      });

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchMenus();
  }, []);

  // ===============================
  // HANDLE INPUT CHANGE
  // ===============================
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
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
        text: "Please login to add a menu item.",
        confirmButtonColor: "#e67e22",
      });

      return;
    }

    setEditId(null);

    setFormData(initialFormData);

    setShowForm(true);

  };

  // ===============================
  // OPEN EDIT FORM
  // ===============================
  const handleEdit = (item) => {

    if (!isLoggedIn) {

      Swal.fire({
        icon: "warning",
        title: "Login Required!",
        text: "Please login to edit menu items.",
        confirmButtonColor: "#e67e22",
      });

      return;
    }

    setEditId(item.id);

    setFormData({
      title: item.title ?? "",
      description: item.description ?? "",
      price: item.price ?? "",
      image: item.image ?? "",
    });

    setShowForm(true);

  };

  // ===============================
  // ADD / UPDATE MENU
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

    const menuData = {
      id: editId ?? 0,
      name: formData.title.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      imageUrl: formData.image.trim(),
    };

    try {

      setSaving(true);

      console.log("Sending Data:", menuData);

      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL;

      const response = await fetch(url, {

        method: editId ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(menuData),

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
          ? "Menu Updated Successfully!"
          : "Menu Added Successfully!",

        text: result?.message ||
          (editId
            ? "Your coffee menu has been updated successfully."
            : "Your new coffee menu item has been added successfully."),

        confirmButtonText: "Great!",

        confirmButtonColor: "#28a745",

      });

      setShowForm(false);

      setEditId(null);

      setFormData(initialFormData);

      await fetchMenus();

    } catch (error) {

      console.error("Save Menu Error:", error);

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
  // DELETE MENU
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

      text: "Do you really want to delete this coffee menu item?",

      showCancelButton: true,

      confirmButtonText: "Yes, Delete It!",

      cancelButtonText: "Cancel",

      confirmButtonColor: "#d33",

      cancelButtonColor: "#6c757d",

      reverseButtons: true,

    });

    if (!confirmDelete.isConfirmed) return;

    try {

      const response = await fetch(`${API_URL}/${id}`, {

        method: "DELETE",

        headers: {
          Accept: "application/json",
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
          "Coffee menu item has been deleted successfully.",

        confirmButtonText: "OK",

        confirmButtonColor: "#28a745",

      });

      await fetchMenus();

    } catch (error) {

      console.error("Delete Menu Error:", error);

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
  // FRONTEND DESIGN
  // ===============================
  return (

    <section className="menu" id="menu">

      {/* HEADING */}

      <h1 className="heading">
        OUR MENU
        <span>Popular Menu</span>
      </h1>

      {/* ADD ICON - AFTER LOGIN ONLY */}

      {isLoggedIn && (

        <div className="menu-admin-actions">

          <button
            type="button"
            className="admin-icon add-icon"
            onClick={handleAdd}
            title="Add Menu"
          >
            <Plus size={22} />
          </button>

        </div>

      )}

      {/* MENU ITEMS */}

      {loading ? (

        <p className="menu-message">
          Loading menu...
        </p>

      ) : (

        <div className="box-container">

          {menuItems.length === 0 ? (

            <p className="menu-message">
              No menu items available.
            </p>

          ) : (

            menuItems.map((item) => (

              <div className="box" key={item.id}>

                {/* EDIT AND DELETE ICONS */}

                {isLoggedIn && (

                  <div className="menu-card-actions">

                    <button
                      type="button"
                      className="admin-icon edit-icon"
                      onClick={() => handleEdit(item)}
                      title="Edit Menu"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className="admin-icon delete-icon"
                      onClick={() => handleDelete(item.id)}
                      title="Delete Menu"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                )}

                {/* IMAGE */}

                <img
                  src={
                    item.image ||
                    "https://erickdc7.github.io/coffee-shop-website-design/image/menu-1.png"
                  }
                  alt={item.title}
                />

                {/* CONTENT */}

                <div className="content">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <span>
                    ${Number(item.price).toFixed(2)}
                  </span>

                </div>

              </div>

            ))

          )}

        </div>

      )}

      {/* ADD / EDIT POPUP */}

      {showForm && isLoggedIn && (

        <div className="menu-modal-overlay">

          <div className="menu-modal">

            <div className="modal-header">

              <h2>
                {editId
                  ? "Edit Coffee Menu"
                  : "Add Coffee Menu"}
              </h2>

              <button
                className="close-btn"
                type="button"
                onClick={() => setShowForm(false)}
              >
                <X size={23} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <label>Menu Name</label>

              <input
                type="text"
                name="title"
                placeholder="Enter coffee name"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <label>Description</label>

              <textarea
                name="description"
                placeholder="Enter description"
                value={formData.description}
                onChange={handleChange}
                required
              />

              <label>Price</label>

              <input
                type="number"
                name="price"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />

              <label>Image URL</label>

              <input
                type="text"
                name="image"
                placeholder="Enter image URL"
                value={formData.image}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="save-btn"
                disabled={saving}
              >

                {saving
                  ? "Saving..."
                  : editId
                    ? "Update Menu"
                    : "Add Menu"}

              </button>

            </form>

          </div>

        </div>

      )}

    </section>

  );

}

export default CoffeeMenu;
