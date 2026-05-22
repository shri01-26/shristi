import React from "react";
import "./BedroomHome.css";
import { Link } from "react-router-dom"; // ✅ IMPORTANT

// images
import bed from "../assets/king1.jpg";
import wardrobe from "../assets/mirror1.jpg";
import bedside from "../assets/bedside1.jpg";
import mattress from "../assets/mat1.jpg";

const bedroomData = [
  { title: "Beds", img: bed, link: "/beds" },
  { title: "Wardrobes", img: wardrobe, link: "/wardrobes" },
  { title: "Bedside", img: bedside, link: "/bedsidetables" },
  { title: "Mattresses", img: mattress, link: "/mattresses" },
];

const BedroomHome = () => {
  return (
    <div className="bedroom-home">

      <section className="bedroom-hero">
        <h1>Bedroom Furniture</h1>
        <p>Relax • Comfort • Storage</p>
      </section>

      <section className="bedroom-grid">
        {bedroomData.map((item, index) => (
          <div className="bedroom-card" key={index}>
            
            <div className="product-image">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="bedroom-card-overlay">
              <h3>{item.title}</h3>

              {/* ✅ WORKING BUTTON */}
              <Link to={item.link}>
                <button>Explore</button>
              </Link>

            </div>
          </div>
        ))}
      </section>

    </div>
  );
};

export default BedroomHome;