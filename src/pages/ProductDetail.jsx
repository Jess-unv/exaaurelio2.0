import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import "../styles/Products.css";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id.toString() === id); // Compara string/number
  const [zoom, setZoom] = useState(false);
  const [selectedImage, setSelectedImage] = useState(product ? product.image : "");
  const [selectedSize, setSelectedSize] = useState(null);
  const [fav, setFav] = useState(false);

  if (!product) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>⚠️ Producto no encontrado</h2>
        <Link to="/productos" className="back-link">← Volver a la tienda</Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      {/* --- Galería con zoom --- */}
      <div className="product-gallery">
        <div
          className={`zoom-container ${zoom ? "zoomed" : ""}`}
          onClick={() => setZoom(!zoom)}
        >
          <img src={selectedImage} alt={product.name} />
        </div>
        <div className="thumbs">
          {[product.image, ...(product.images || [])].map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`thumb-${i}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* --- Info del producto --- */}
      <div className="product-info-detail">
        <Link to="/productos" className="back-link">← Volver a productos</Link>
        <h2>{product.name}</h2>
        <p className="price">${product.price}</p>

        {/* Estrellas */}
        <div className="rating">
          {"★".repeat(product.rating || 4)}
          {"☆".repeat(5 - (product.rating || 4))}
        </div>

        {/* Colores */}
        {product.colors && (
          <div className="colors">
            <h4>Colores</h4>
            <div className="color-options">
              {product.colors.map((c, i) => (
                <div
                  key={i}
                  className="color-circle"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tallas */}
        {product.sizes && (
          <div className="sizes">
            <h4>Tallas</h4>
            <div className="size-options">
              {product.sizes.map((s, i) => (
                <button
                  key={i}
                  className={`size-btn ${selectedSize === s ? "active" : ""}`}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Botones */}
        <div className="actions">
          <button className="btn-cart">Agregar al carrito</button>
          <button
            className={`btn-fav ${fav ? "active" : ""}`}
            onClick={() => setFav(!fav)}
          >
            ♥
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
