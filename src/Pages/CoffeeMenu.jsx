import React from "react";
import "./CoffeeMenu.css";

const menuItems = [
  {
    id: 1,
    title: "Our Special Coffee",
    description:
      "Lorem Ipsum Dolor Sit Amet Consectetur, Adipisicing Elit. Tenetur, Sed.",
    price: "$8.99",
    image:
      "https://erickdc7.github.io/coffee-shop-website-design/image/menu-1.png",
  },
  {
    id: 2,
    title: "Our Special Coffee",
    description:
      "Lorem, Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Vel, Fugit.",
    price: "$8.99",
    image:
      "https://erickdc7.github.io/coffee-shop-website-design/image/menu-2.png",
  },
  {
    id: 3,
    title: "Our Special Coffee",
    description:
      "Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Voluptatibus, Recusandae.",
    price: "$8.99",
    image:
      "https://erickdc7.github.io/coffee-shop-website-design/image/menu-3.png",
  },
  {
    id: 4,
    title: "Our Special Coffee",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit. Esse, Quas.",
    price: "$8.99",
    image:
      "https://erickdc7.github.io/coffee-shop-website-design/image/menu-4.png",
  },
  {
    id: 5,
    title: "Our Special Coffee",
    description:
      "Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Officia, Vitae.",
    price: "$8.99",
    image:
      "https://erickdc7.github.io/coffee-shop-website-design/image/menu-5.png",
  },
  {
    id: 6,
    title: "Our Special Coffee",
    description:
      "Lorem Ipsum Dolor, Sit Amet Consectetur Adipisicing Elit. Unde, Expedita!",
    price: "$8.99",
    image:
      "https://erickdc7.github.io/coffee-shop-website-design/image/menu-6.png",
  },
];

function CoffeeMenu() {
  return (
    <section className="menu" id="menu">

      <h1 className="heading">
        OUR MENU
        <span>Popular Menu</span>
      </h1>

      <div className="box-container">
        {menuItems.map((item) => (
          <div className="box" key={item.id}>

            <img src={item.image} alt={item.title} />

            <div className="content">
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span>{item.price}</span>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default CoffeeMenu;