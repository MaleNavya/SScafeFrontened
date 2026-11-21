
import { Sprout, Store, Truck } from 'lucide-react';
import './About.css';

const About = () => {
  const features = [
    {
      id: 1,
      icon: <Sprout size={38} strokeWidth={1.5} color="#c5a77d" />,
      title: 'Quality Coffee',
    },
    {
      id: 2,
      icon: <Store size={38} strokeWidth={1.5} color="#c5a77d" />,
      title: 'Our Branches',
    },
    {
      id: 3,
      icon: <Truck size={38} strokeWidth={1.5} color="#c5a77d" />,
      title: 'Free Delivery',
    },
  ];

  return (
    <section className="about" id="about">

      <h1 className="heading">
        About Us
        <span>Why Choose Us</span>
      </h1>

      <div className="row">

        <div className="image">
          <img
            src="https://erickdc7.github.io/coffee-shop-website-design/image/about-img.png"
            alt="Coffee shop"
          />
        </div>

        <div className="content">

          <h3>What's Make Our Coffee Special!</h3>

          <p>
            Enjoy the perfect cup of coffee made with freshly
            selected coffee beans. We bring you rich flavors,
            quality ingredients and a wonderful coffee experience.
          </p>

          <a href="#read-more" className="btn">
            Read More
          </a>

          <div className="icons-container">

            {features.map((item) => (
              <div className="icons" key={item.id}>

                <div className="icon-wrapper">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;
