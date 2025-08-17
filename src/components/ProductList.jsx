import React from "react";
import ProductCard from "./ProductCard";
import { products } from "../data/products";
import "../styles/Products.css";

function ProductList() {
  return (
    <section className="products-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}

export default ProductList;
