import React from "react";
import products from "../data/products";
import { Link } from "react-router-dom";

const Beds = () => {

  const beds = products.filter((item) =>
    ["king", "queen", "storagebed", "hydraulic"].includes(item.category)
  );

  return (
    <div className="product-page">
      <h1>All Beds</h1>

      <div className="product-grid">
        {beds.map((item) => (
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

export default Beds;