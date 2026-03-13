import React from "react";

function ProductCard({ name, price, category }) {
  return (
    <div style={{border: "1px solid black", padding: "10px", margin: "10px"}}>
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>
      <p>Category: {category}</p>
    </div>
  );
}

export default ProductCard;