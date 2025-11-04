import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={product.image || "https://via.placeholder.com/300x300"}
        className="card-img-top"
        alt={product.name}
      />
      <div className="card-body text-center">
        <h5 className="card-title mb-2">{product.name}</h5>
        <p className="fw-bold text-success">Rs. {product.price}</p>
        <Link
          to={`/product/${product._id || product.id}`}
          className="btn btn-primary btn-sm"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
