import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const productId = product._id || product.id;

  const defaultImage = '/placeholder-product.png';
  const imageSrc = product.image
    ? (product.image.startsWith('http') ? product.image : `http://localhost:3000/${product.image}`)
    : defaultImage;

  return (
    <div className="card h-100 shadow-sm">
      <div className="position-relative overflow-hidden">
        <img
          src={imageSrc}
          className="card-img-top"
          alt={product.name}
          style={{ height: "300px", objectFit: "cover", transition: "transform 0.3s ease" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
        {product.discount && (
          <span className="badge bg-danger position-absolute top-0 end-0 m-2">
            -{product.discount}%
          </span>
        )}
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title mb-2">{product.name}</h5>
        <p className="text-muted small mb-2">{product.category || "Clothing"}</p>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <div>
            <span className="fw-bold text-primary fs-5">${product.price}</span>
            {product.originalPrice && (
              <span className="text-muted text-decoration-line-through ms-2">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <Link
            to={`/product/${productId}`}
            className="btn btn-primary btn-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
