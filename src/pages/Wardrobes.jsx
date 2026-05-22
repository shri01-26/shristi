import React from "react";
import products from "../data/products";
import { Link } from "react-router-dom";
import "./ProductGrid.css";

const Wardrobes = () => {

  const wardrobes = products.filter((item) =>
    ["storage", "openable", "wardrobe-other"].includes(item.category)
  );

  return (
    <div className="product-page">
      <h1>Wardrobes</h1>

      <div className="product-grid">
        {wardrobes.map((item) => (   // ✅ FIXED
          <div className="product-card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>

            <Link to={`/product/${item.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wardrobes;