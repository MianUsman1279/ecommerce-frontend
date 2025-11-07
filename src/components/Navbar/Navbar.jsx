import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar({ cartCount }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light fixed-top ${
        isScrolled ? "bg-white shadow-sm" : "bg-light"
      }`}
      style={{ transition: "all 0.3s ease" }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <span className="fs-3">👔</span>
          <span className="ms-2 d-none d-sm-inline">FashionHub</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/#products" onClick={() => setIsMenuOpen(false)}>
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/#about" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/#contact" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <Link
              className="nav-link position-relative"
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="bi bi-bag fs-5"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              className="btn btn-outline-primary"
              to="/login"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="bi bi-person me-1"></i>
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
