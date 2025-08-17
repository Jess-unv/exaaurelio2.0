import React from "react";
import ProductList from "../components/ProductList";
import { products } from "../data/products";
import "../styles/Products.css";

function Products() {
  return (
    <div className="products-page">
      <ProductList products={products} />
    </div>
  );
}

export default Products;
