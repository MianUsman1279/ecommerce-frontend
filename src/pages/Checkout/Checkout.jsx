import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getCartItems, getCartTotal, clearCart } from "../../utils/cartUtils";
import { toast } from "react-toastify";

export default function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    shipping_address: "",
    city: "",
    zip_code: "",
  });

  useEffect(() => {
    const items = getCartItems();
    if (items.length === 0) {
      toast.warning("Your cart is empty");
      navigate("/cart");
      return;
    }
    setCartItems(items);
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.customer_name || !formData.customer_email || !formData.shipping_address) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const total_amount = getCartTotal();
      
      const orderData = {
        ...formData,
        total_amount,
        items: cartItems.map(item => ({
          product_id: item.id || item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        status: "Pending",
      };

      const response = await axios.post(
        "http://localhost:3000/api/orders/create",
        orderData
      );

      toast.success(response.data.message || "Order placed successfully!");
      clearCart();
      navigate("/");
    } catch (error) {
      console.error("Order error:", error);
      toast.error(
        error.response?.data?.message || "Failed to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const total = getCartTotal();

  return (
    <div className="container py-5" style={{ paddingTop: "120px" }}>
      <h2 className="fw-bold mb-4 text-center">Checkout</h2>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Shipping Information</h5>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="customer_name"
                      value={formData.customer_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="customer_email"
                      value={formData.customer_email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="customer_phone"
                      value={formData.customer_phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Shipping Address *</label>
                    <textarea
                      className="form-control"
                      name="shipping_address"
                      rows="3"
                      value={formData.shipping_address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">ZIP Code</label>
                    <input
                      type="text"
                      className="form-control"
                      name="zip_code"
                      value={formData.zip_code}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Processing...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        Place Order
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm sticky-top" style={{ top: "100px" }}>
            <div className="card-body">
              <h5 className="fw-bold mb-4">Order Summary</h5>
              <div className="mb-3">
                {cartItems.map((item) => (
                  <div key={item.id || item._id} className="d-flex justify-content-between mb-2">
                    <div>
                      <span className="fw-semibold">{item.name}</span>
                      <small className="text-muted d-block">Qty: {item.quantity}</small>
                    </div>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <h5 className="fw-bold">Total</h5>
                <h5 className="fw-bold text-primary">${total.toFixed(2)}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
