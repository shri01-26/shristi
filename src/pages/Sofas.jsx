import React from "react";
import products from "../data/products";
import { Link } from "react-router-dom"; // ✅ ADD THIS
import "./ProductGrid.css";

const Sofas = () => {

  const sofaProducts = products.filter((item) =>
    [
      "fabric",
      "leather",
      "corner",
      "recliner",
      "single",
      "three",
      "bed",
      "set",
      "wooden"
    ].includes(item.category)
  );

  return (
    <div className="product-page">

      <h1>All Sofas</h1>

      <div className="product-grid">
        {sofaProducts.map((item) => (
          <div className="product-card" key={item.id}>
            
            <img src={item.img} alt={item.name} />
            
            <h3>{item.name}</h3>
            
            {/* ✅ FIX */}
            <p className="price">{item.price}</p>

            {/* ✅ FIX */}
            <div className="product-info">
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

export default Sofas;