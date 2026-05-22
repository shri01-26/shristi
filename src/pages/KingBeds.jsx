import React from "react";
import "./ProductGrid.css";
import { Link } from "react-router-dom";
import products from "../data/products";

const KingBeds = () => {

  // sirf king category filter
  const kingBeds = products.filter(
    (item) => item.category === "king"
  );

  return (
    <div className="product-page">

      <div className="product-hero">
        <h1>King Size Beds</h1>
        <p>Luxury • Comfort • Spacious</p>
      </div>

      <div className="product-grid">
        {kingBeds.map((item) => (
          <div className="product-card" key={item.id}>
            
            <div className="product-image">
              <img src={item.img} alt={item.name} />
            </div>

            <div className="product-info">
              <h3>{item.name}</h3>
              <p className="price">{item.price}</p>

              <Link to={`/product/${item.id}`}>
                <button>View Details</button>
              </Link>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default KingBeds;