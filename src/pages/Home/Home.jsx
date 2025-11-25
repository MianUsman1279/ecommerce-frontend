import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import axios from "axios";

export default function Home({ setCartCount }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:3000/api/products/");
      setProducts(response.data.products || response.data || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please try again later.");
      // Set mock data for demo if API fails
      // setProducts([
      //   {
      //     _id: "1",
      //     name: "Classic White T-Shirt",
      //     price: 29.99,
      //     image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
      //     category: "T-Shirts"
      //   },
      //   {
      //     _id: "2",
      //     name: "Denim Jacket",
      //     price: 79.99,
      //     image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
      //     category: "Jackets"
      //   },
      //   {
      //     _id: "3",
      //     name: "Slim Fit Jeans",
      //     price: 59.99,
      //     image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
      //     category: "Jeans"
      //   },
      //   {
      //     _id: "4",
      //     name: "Cotton Hoodie",
      //     price: 49.99,
      //     image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
      //     category: "Hoodies"
      //   }
      // ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ paddingTop: "80px" }}>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5 mb-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">Welcome to FashionHub</h1>
          <p className="lead mb-4">
            Discover the latest trends in fashion. Quality clothing for every occasion.
          </p>
          <a href="#products" className="btn btn-light btn-lg">
            Shop Now <i className="bi bi-arrow-right ms-2"></i>
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="container py-5">
        <h2 className="text-center fw-bold mb-5">
          <span className="border-bottom border-3 border-primary pb-2">Our Products</span>
        </h2>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error && products.length === 0 ? (
          <div className="alert alert-danger text-center">{error}</div>
        ) : (
          <div className="row g-4">
            {products.length > 0 ? (
              products.map((product) => (
                <div key={product._id || product.id} className="col-md-6 col-lg-4 col-xl-3">
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <p className="text-muted">No products available at the moment.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section id="about" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Why Choose Us</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="p-4">
                <i className="bi bi-truck fs-1 text-primary mb-3"></i>
                <h5 className="fw-bold">Free Shipping</h5>
                <p className="text-muted">On orders over $50</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="p-4">
                <i className="bi bi-arrow-counterclockwise fs-1 text-primary mb-3"></i>
                <h5 className="fw-bold">Easy Returns</h5>
                <p className="text-muted">30-day return policy</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="p-4">
                <i className="bi bi-shield-check fs-1 text-primary mb-3"></i>
                <h5 className="fw-bold">Secure Payment</h5>
                <p className="text-muted">100% secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container py-5">
        <h2 className="text-center fw-bold mb-5">Get in Touch</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title mb-3">Contact Us</h5>
                <p className="text-muted mb-3">
                  Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
                <div className="mb-3">
                  <i className="bi bi-envelope me-2"></i>
                  info@fashionhub.com
                </div>
                <div>
                  <i className="bi bi-telephone me-2"></i>
                  +1 234 567 890
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
