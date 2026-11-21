
import { useState } from "react";
import "./Review.css";

function Review() {
  const reviews = [
    {
      id: 1,
      name: "John Deo",
      title: "Satisfied Client",
      image: "https://erickdc7.github.io/coffee-shop-website-design/image/pic-1.png",
      message:
        "Lorem Ipsum Dolor, Sit Amet Consectetur Adipisicing Elit. Eligendi Modi Perspiciatis Distinctio Velit Aliquid A.",
    },
    {
      id: 2,
      name: "John Deo",
      title: "Satisfied Client",
      image: "https://erickdc7.github.io/coffee-shop-website-design/image/pic-2.png",
      message:
        "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit. Quo, Earum Quis Dolorem Quaerat Tenetur Illum.",
    },
    {
      id: 3,
      name: "John Deo",
      title: "Satisfied Client",
      image: "https://erickdc7.github.io/coffee-shop-website-design/image/pic-3.png",
      message:
        "Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Eligendi Modi Perspiciatis Distinctio Velit Aliquid A.",
    },
    {
      id: 4,
      name: "John Deo",
      title: "Satisfied Client",
      image: "https://erickdc7.github.io/coffee-shop-website-design/image/pic-4.png",
      message:
        "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit. Quo, Earum Quis Dolorem Quaerat Tenetur Illum.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleReviews = [
    reviews[currentIndex],
    reviews[(currentIndex + 1) % reviews.length],
  ];

  return (
    <section className="reviews" id="review">

      {/* Heading */}
      <h1 className="heading">
        REVIEWS
        <span>What People Says</span>
      </h1>

      {/* Review Cards */}
      <div className="review-container">

        {visibleReviews.map((review) => (
          <div className="review-card" key={review.id}>

            <span className="quote quote-left">“</span>

            <img
              src={review.image}
              alt={review.name}
              className="customer-img"
            />

            <div className="stars">★★★★★</div>

            <p>{review.message}</p>

            <h3>{review.name}</h3>

            <div className="customer-title">
              {review.title}
            </div>

            <span className="quote quote-right">”</span>

          </div>
        ))}

      </div>

      {/* Pagination Dots */}
      <div className="review-pagination">

        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className={currentIndex === index ? "active" : ""}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}

      </div>

    </section>
  );
}

export default Review;
