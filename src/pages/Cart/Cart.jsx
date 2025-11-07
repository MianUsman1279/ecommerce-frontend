import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCartItems, removeFromCart, updateQuantity, getCartTotal } from "../../utils/cartUtils";
import { toast } from "react-toastify";

export default function Cart({ setCartCount }) {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
    // Listen for cart updates
    const handleStorageChange = () => loadCart();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const loadCart = () => {
    const items = getCartItems();
    setCartItems(items);
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalCount);
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    loadCart();
    toast.success("Item removed from cart");
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemove(id);
      return;
    }
    updateQuantity(id, newQuantity);
    loadCart();
  };

  const total = getCartTotal();

  if (cartItems.length === 0) {
    return (
      <div className="container py-5" style={{ paddingTop: "120px", minHeight: "60vh" }}>
        <div className="text-center py-5">
          <i className="bi bi-cart-x display-1 text-muted"></i>
          <h3 className="mt-3 mb-3">Your cart is empty</h3>
          <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="btn btn-primary btn-lg">
            <i className="bi bi-arrow-left me-2"></i>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ paddingTop: "120px" }}>
      <h2 className="fw-bold mb-4">Shopping Cart</h2>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              {cartItems.map((item) => (
                <div key={item.id || item._id} className="d-flex align-items-center border-bottom pb-4 mb-4">
                  <img
                    src={item.image || "https://via.placeholder.com/100?text=Product"}
                    alt={item.name}
                    className="rounded me-4"
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                  />
                  <div className="flex-grow-1">
                    <h5 className="mb-1">{item.name}</h5>
                    <p className="text-muted mb-2">${item.price} each</p>
                    <div className="d-flex align-items-center gap-3">
                      <div className="input-group" style={{ width: "120px" }}>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => handleQuantityChange(item.id || item._id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <input
                          type="number"
                          className="form-control text-center"
                          value={item.quantity}
                          onChange={(e) => {
                            const qty = parseInt(e.target.value) || 1;
                            handleQuantityChange(item.id || item._id, qty);
                          }}
                          min="1"
                        />
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => handleQuantityChange(item.id || item._id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleRemove(item.id || item._id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                  <div className="text-end ms-3">
                    <h5 className="fw-bold">${(item.price * item.quantity).toFixed(2)}</h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm sticky-top" style={{ top: "100px" }}>
            <div className="card-body">
              <h5 className="fw-bold mb-4">Order Summary</h5>
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <h5 className="fw-bold">Total</h5>
                <h5 className="fw-bold text-primary">${total.toFixed(2)}</h5>
              </div>
              <button
                className="btn btn-primary w-100 btn-lg mb-3"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
              <Link to="/" className="btn btn-outline-secondary w-100">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
