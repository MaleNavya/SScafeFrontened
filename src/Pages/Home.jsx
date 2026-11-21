
import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import "./Home.css";

function Home({ isLoggedIn }) {
  const [coffeeImage, setCoffeeImage] = useState(
    "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-1.png"
  );

  const coffeeImages = [
    "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-1.png",
    "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-2.png",
    "https://erickdc7.github.io/coffee-shop-website-design/image/home-img-3.png"
  ];

  // Add Home
  const handleAdd = () => {
    alert("Add Home");
  };

  // Edit Home
  const handleEdit = () => {
    alert("Edit Home");
  };

  // Delete Home
  const handleDelete = () => {
    alert("Delete Home");
  };

  return (
    <section className="coffee-home">

      {/* Admin Icons - Only After Login */}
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
          >
            <Pencil size={20} />
          </button>

          <button
            type="button"
            title="Delete"
            onClick={handleDelete}
          >
            <Trash2 size={20} />
          </button>

        </div>
      )}

      {/* Main Content */}
      <div className="coffee-row">

        <div className="coffee-content">
          <h1>
            Fresh Coffee
            <br />
            In The Morning
          </h1>

          <a href="#products" className="coffee-btn">
            Buy One Now
          </a>
        </div>

        {/* Coffee Image */}
        <div className="coffee-image">
          <img
            src={coffeeImage}
            alt="Hot Coffee"
            className="main-coffee-img"
          />
        </div>

      </div>

      {/* Bottom Image Slider */}
      <div className="coffee-slider">

        {coffeeImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Coffee ${index + 1}`}
            onClick={() => setCoffeeImage(image)}
            className={
              coffeeImage === image ? "active" : ""
            }
          />
        ))}

      </div>

    </section>
  );
}

export default Home;
