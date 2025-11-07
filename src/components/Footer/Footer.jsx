import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">
              <span className="me-2">👔</span>FashionHub
            </h5>
            <p className="text-muted">
              Your one-stop destination for trendy and fashionable clothing.
              Quality products at affordable prices.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light">
                <i className="bi bi-facebook fs-5"></i>
              </a>
              <a href="#" className="text-light">
                <i className="bi bi-instagram fs-5"></i>
              </a>
              <a href="#" className="text-light">
                <i className="bi bi-twitter fs-5"></i>
              </a>
            </div>
          </div>

          <div className="col-md-2">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/#products" className="text-muted text-decoration-none">
                  Products
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/cart" className="text-muted text-decoration-none">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md-2">
            <h6 className="fw-bold mb-3">Customer</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/login" className="text-muted text-decoration-none">
                  Login
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/signup" className="text-muted text-decoration-none">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Contact Info</h6>
            <p className="text-muted mb-2">
              <i className="bi bi-geo-alt me-2"></i>
              123 Fashion Street, City
            </p>
            <p className="text-muted mb-2">
              <i className="bi bi-envelope me-2"></i>
              info@fashionhub.com
            </p>
            <p className="text-muted">
              <i className="bi bi-telephone me-2"></i>
              +1 234 567 890
            </p>
          </div>
        </div>

        <hr className="my-4 bg-secondary" />

        <div className="text-center text-muted">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} FashionHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
