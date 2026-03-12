import React from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductList({ addToCart }) {
  return (
    <div className="product-list">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;