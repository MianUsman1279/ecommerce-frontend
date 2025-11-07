import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { addToCart, getCartItemCount } from "../../utils/cartUtils";
import { toast } from "react-toastify";

export default function ProductDetail({ setCartCount }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:3000/api/products/${id}`);
      setProduct(response.data.product || response.data);
    } catch (err) {
      console.error("Error fetching product:", err);
      toast.error("Failed to load product details");
      // Mock data for demo
      setProduct({
        _id: id,
        name: "Classic White T-Shirt",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        description: "Premium quality cotton t-shirt. Comfortable fit and durable material. Perfect for everyday wear.",
        category: "T-Shirts",
        stock: 50
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    
    const newCount = getCartItemCount();
    setCartCount(newCount);
    toast.success(`Added ${quantity} item(s) to cart!`);
  };

  if (loading) {
    return (
      <div className="container py-5" style={{ paddingTop: "120px" }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5" style={{ paddingTop: "120px" }}>
        <div className="text-center">
          <h3>Product not found</h3>
          <Link to="/" className="btn btn-primary mt-3">
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ paddingTop: "120px" }}>
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/#products">Products</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="row g-5">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <img
              src={product.image || "https://via.placeholder.com/600x600?text=Product"}
              className="card-img-top rounded"
              alt={product.name}
              style={{ height: "500px", objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="col-md-6">
          <h1 className="fw-bold mb-3">{product.name}</h1>
          <div className="mb-3">
            <span className="badge bg-primary me-2">{product.category || "Clothing"}</span>
            {product.stock > 0 ? (
              <span className="badge bg-success">In Stock</span>
            ) : (
              <span className="badge bg-danger">Out of Stock</span>
            )}
          </div>
          
          <h2 className="text-primary fw-bold mb-4">${product.price}</h2>
          
          <p className="lead mb-4">{product.description || "Premium quality product with excellent craftsmanship."}</p>

          {product.stock > 0 && (
            <>
              <div className="mb-4">
                <label className="form-label fw-semibold">Quantity:</label>
                <div className="input-group" style={{ maxWidth: "150px" }}>
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    className="form-control text-center"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    max={product.stock}
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  >
                    +
                  </button>
                </div>
                <small className="text-muted">Available: {product.stock} items</small>
              </div>

              <div className="d-flex gap-3 mb-4">
                <button
                  className="btn btn-primary btn-lg px-5"
                  onClick={handleAddToCart}
                >
                  <i className="bi bi-cart-plus me-2"></i>
                  Add to Cart
                </button>
                <Link
                  to="/cart"
                  className="btn btn-outline-dark btn-lg px-4"
                >
                  <i className="bi bi-bag-check me-2"></i>
                  View Cart
                </Link>
              </div>
            </>
          )}

          <div className="card bg-light border-0 mt-4">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Product Details</h6>
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <strong>Category:</strong> {product.category || "Clothing"}
                </li>
                <li className="mb-2">
                  <strong>Material:</strong> {product.material || "Premium Quality"}
                </li>
                <li className="mb-2">
                  <strong>Stock:</strong> {product.stock || "Available"} items
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
