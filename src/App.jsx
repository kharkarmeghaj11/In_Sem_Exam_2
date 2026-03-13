import React from "react";
import ProductCard from "./ProductCard";

function App() {

  const products = [
    { id: 1, name: "Laptop", price: 70000, category: "Electronics" },
    { id: 2, name: "Phone", price: 5000, category: "Electronics" },
    { id: 3, name: "Shoes", price: 200, category: "Fashion" }
  ];

  return (
    <div>
      <h1>Product Catalog</h1>

      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}

    </div>
  );
}

export default App;