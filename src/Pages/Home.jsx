import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Plus, Pencil, Trash2 } from "lucide-react";
import "./Home.css";

// Backend URL
const API_URL = "http://localhost:5000/gateway/menu/HomeBanner";

function Home({ isLoggedIn }) {
  const defaultHome = {
    title: "Fresh Coffee",
    subtitle: "In The Morning",
    buttonText: "Buy One Now",
    buttonLink: "#products",
    image:
      "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-1.png",
  };

  const coffeeImages = [
    "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-1.png",
    "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-2.png",
    "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-3.png",
  ];

  const [homeData, setHomeData] = useState(defaultHome);
  const [coffeeImage, setCoffeeImage] = useState(defaultHome.image);
  const [homeId, setHomeId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // SweetAlert2 common settings
  const showAlert = (icon, title, text) => {
    return Swal.fire({
      icon,
      title,
      text,
      confirmButtonColor: "#6f4e37",
    });
  };

  // GET HOME DATA
  const fetchHome = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);
      const data = response.data;

      // Supports both object and array responses
      const item = Array.isArray(data) ? data[0] : data;

      if (item && (item._id || item.id)) {
        setHomeData({
          title: item.title || "",
          subtitle: item.subtitle || "",
          buttonText: item.buttonText || "",
          buttonLink: item.buttonLink || "#products",
          image: item.image || defaultHome.image,
        });

        setHomeId(item._id || item.id);
        setCoffeeImage(item.image || defaultHome.image);
        setIsDeleted(false);
      } else {
        setHomeId(null);
        setHomeData(defaultHome);
        setCoffeeImage(defaultHome.image);
        setIsDeleted(false);
      }
    } catch (err) {
      console.error("Fetch Home Error:", err);
      setError("Unable to load home section.");

      showAlert(
        "error",
        "Loading Failed",
        err.response?.data?.message ||
          "Unable to load home section."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHome();
  }, []);

  // ADD HOME
  const handleAdd = () => {
    if (!isLoggedIn) return;

    setHomeData({
      ...defaultHome,
      title: "",
      subtitle: "",
      buttonText: "",
    });

    setCoffeeImage(defaultHome.image);
    setShowForm(true);
    setError("");
  };

  // EDIT HOME
  const handleEdit = () => {
    if (!isLoggedIn || !homeId) return;

    setShowForm(true);
    setError("");
  };

  // SAVE HOME (POST / PUT)
  const handleSave = async (e) => {
    e.preventDefault();

    if (!isLoggedIn || saving) return;

    try {
      setSaving(true);
      setError("");

      const payload = {
        title: homeData.title.trim(),
        subtitle: homeData.subtitle.trim(),
        buttonText: homeData.buttonText.trim(),
        buttonLink: homeData.buttonLink.trim(),
        image: homeData.image,
      };

      let response;

      if (homeId) {
        response = await axios.put(
          `${API_URL}/${homeId}`,
          payload
        );
      } else {
        response = await axios.post(API_URL, payload);
      }

      const savedData = response.data || {};

      setHomeId(savedData._id || savedData.id || homeId);
      setHomeData(payload);
      setCoffeeImage(payload.image);
      setShowForm(false);
      setIsDeleted(false);

      await showAlert(
        "success",
        "Success!",
        homeId
          ? "Home section updated successfully!"
          : "Home section added successfully!"
      );

      await fetchHome();
    } catch (err) {
      console.error("Save Home Error:", err);

      const message =
        err.response?.data?.message ||
        "Unable to save home section.";

      setError(message);

      showAlert("error", "Save Failed", message);
    } finally {
      setSaving(false);
    }
  };

  // DELETE HOME
  const handleDelete = async () => {
    if (!isLoggedIn) return;

    if (!homeId) {
      showAlert(
        "warning",
        "No Home Section",
        "No home section available to delete."
      );
      return;
    }

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this home section?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6f4e37",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${API_URL}/${homeId}`);

      setHomeId(null);
      setHomeData(defaultHome);
      setCoffeeImage(defaultHome.image);
      setIsDeleted(true);
      setShowForm(false);

      await showAlert(
        "success",
        "Deleted!",
        "Home section deleted successfully!"
      );
    } catch (err) {
      console.error("Delete Home Error:", err);

      const message =
        err.response?.data?.message ||
        "Unable to delete home section.";

      setError(message);

      showAlert("error", "Delete Failed", message);
    }
  };

  // CHANGE IMAGE
  const handleImageChange = (image) => {
    setCoffeeImage(image);

    setHomeData((prev) => ({
      ...prev,
      image,
    }));
  };

  // CANCEL FORM
  const handleCancel = async () => {
    setShowForm(false);
    await fetchHome();
  };

  if (loading) {
    return <section className="coffee-home">Loading...</section>;
  }

  return (
    <section className="coffee-home">

      {/* ADMIN ACTIONS */}
      {isLoggedIn && (
        <div className="home-admin-actions">

          <button
            type="button"
            title="Add"
            onClick={handleAdd}
          >
            <Plus size={20} />
          </button>

          <button
            type="button"
            title="Edit"
            onClick={handleEdit}
            disabled={!homeId}
          >
            <Pencil size={20} />
          </button>

          <button
            type="button"
            title="Delete"
            onClick={handleDelete}
            disabled={!homeId}
          >
            <Trash2 size={20} />
          </button>

        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <p className="home-error">{error}</p>
      )}

      {/* ADD / EDIT FORM */}
      {isLoggedIn && showForm && (
        <form
          className="home-edit-form"
          onSubmit={handleSave}
        >
          <h2>
            {homeId ? "Edit Home Section" : "Add Home Section"}
          </h2>

          <label>Heading</label>
          <input
            type="text"
            value={homeData.title}
            onChange={(e) =>
              setHomeData({
                ...homeData,
                title: e.target.value,
              })
            }
            placeholder="Enter heading"
            required
          />

          <label>Subheading</label>
          <input
            type="text"
            value={homeData.subtitle}
            onChange={(e) =>
              setHomeData({
                ...homeData,
                subtitle: e.target.value,
              })
            }
            placeholder="Enter subheading"
            required
          />

          <label>Button Text</label>
          <input
            type="text"
            value={homeData.buttonText}
            onChange={(e) =>
              setHomeData({
                ...homeData,
                buttonText: e.target.value,
              })
            }
            placeholder="Enter button text"
            required
          />

          <label>Button Link</label>
          <input
            type="text"
            value={homeData.buttonLink}
            onChange={(e) =>
              setHomeData({
                ...homeData,
                buttonLink: e.target.value,
              })
            }
            placeholder="Enter button link"
          />

          <label>Select Coffee Image</label>

          <div className="form-image-list">
            {coffeeImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Coffee ${index + 1}`}
                onClick={() => handleImageChange(image)}
                className={
                  homeData.image === image ? "active" : ""
                }
              />
            ))}
          </div>

          <div className="home-form-actions">
            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* DELETED MESSAGE */}
      {isDeleted ? (
        <h2>Home section has been deleted.</h2>
      ) : (
        <>
          {/* MAIN CONTENT */}
          <div className="coffee-row">

            <div className="coffee-content">
              <h1>
                {homeData.title}
                <br />
                {homeData.subtitle}
              </h1>

              <a
                href={homeData.buttonLink}
                className="coffee-btn"
              >
                {homeData.buttonText}
              </a>
            </div>

            {/* COFFEE IMAGE */}
            <div className="coffee-image">
              <img
                src={coffeeImage}
                alt="Hot Coffee"
                className="main-coffee-img"
              />
            </div>

          </div>

          {/* IMAGE SLIDER */}
          <div className="coffee-slider">
            {coffeeImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Coffee ${index + 1}`}
                onClick={() => handleImageChange(image)}
                className={
                  coffeeImage === image ? "active" : ""
                }
              />
            ))}
          </div>
        </>
      )}

    </section>
  );
}

export default Home;
