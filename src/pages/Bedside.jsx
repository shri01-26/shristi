import React from "react";
import products from "../data/products";
import { Link } from "react-router-dom";
import "./ProductGrid.css";

const BedsideTables = () => {

  const bedside = products.filter(
    (item) => item.category === "bedside"
  );

  return (
    <div className="product-page">

      <h1>Bedside Tables</h1>

      <div className="product-grid">
        {bedside.map((item) => (
          <div className="product-card" key={item.id}>
            
            <img src={item.img} alt={item.name} />
            
            <h3>{item.name}</h3>
            
            <p className="price">{item.price}</p>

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

export default BedsideTables;