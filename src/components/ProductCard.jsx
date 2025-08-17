import React from "react";
import { Link } from "react-router-dom";
import "../styles/Products.css";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/productos/${product.id}`}>
        <img src={product.image} alt={product.name} className="product-img" />
        <h3 className="product-title">{product.name}</h3>
        <p className="product-price">${product.price}</p>
        <p className="product-desc">{product.description}</p>
      </Link>
    </div>
  );
}

export default ProductCard;
