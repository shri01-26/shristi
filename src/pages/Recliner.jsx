import React from "react";
import products from "../data/products";
import { Link } from "react-router-dom";
import "./ProductGrid.css";

const Recliners = () => {

  // 🔥 MULTIPLE CATEGORY FILTER
  const data = products.filter((item) =>
    ["recliner", "single", "three"].includes(item.category)
  );

  return (
    <div className="product-page">
      <h1>Recliners & Seating</h1>

      <div className="product-grid">
        {data.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
             <div class="product-info">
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

export default Recliners;