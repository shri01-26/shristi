import React from "react";
import "./ProductGrid.css";
import { Link } from "react-router-dom";
import products from "../data/products";

const BedsideTables = () => {

  const bedside = products.filter(
    (item) => item.category === "bedside"
  );

  return (
    <div className="product-page">

      <div className="product-hero">
        <h1>Bedside Tables</h1>
        <p>Compact • Functional • Stylish</p>
      </div>

      <div className="product-grid">
        {bedside.map((item) => (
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

export default BedsideTables;