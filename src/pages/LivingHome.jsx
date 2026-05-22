import React from "react";
import "./LivingHome.css";
import { Link } from "react-router-dom";

// images
import sofa from "../assets/sofa1.jpg";
import recliner from "../assets/reclinersofa.jpg";
import table from "../assets/centertable.jpg";
import set from "../assets/sofaset.jpg";

const livingData = [
  { title: "Sofas", img: sofa, link: "/sofas" },
  { title: "Recliner", img: recliner, link: "/recliner" },
  { title: "Center Table", img: table, link: "/centertable" },
  { title: "Living Set", img: set, link: "/livingset" },
];

const LivingHome = () => {
  return (
    <div className="living-home">

      {/* HERO */}
      <section className="living-hero">
        <h1>Living Room Furniture</h1>
        <p>Comfort • Style • Functionality</p>
      </section>

      {/* GRID */}
      <section className="living-grid">
        {livingData.map((item, index) => (
          <div className="living-card" key={index}>
            
            <div className="product-image">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="living-card-overlay">
              <h3>{item.title}</h3>

              {/* 🔥 WORKING BUTTON */}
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

export default LivingHome;