import React, { useState, useEffect } from "react";

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({
    customer_name: "",
    customer_email: "",
    address: "",
  });
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  // Handle input changes
  const handleCustomerChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleCardChange = (e) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };

  // Place order
  const placeOrder = async () => {
    if (!customer.customer_name || !customer.customer_email || !card.number) {
      alert("Please fill all fields!");
      return;
    }

    const total_amount = cart.reduce((sum, item) => sum + item.price, 0);
    const orderData = {
      ...customer,
      total_amount,
    };

    try {
      const res = await fetch("http://localhost:3000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Order placed successfully!");
        localStorage.removeItem("cart");
        setCart([]);
      } else {
        alert(data.message || "Order failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Checkout</h2>
      <div className="row">
        {/* Left: Customer & Payment Info */}
        <div className="col-lg-7">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3">Billing Details</h5>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="customer_name"
                    className="form-control"
                    value={customer.customer_name}
                    onChange={handleCustomerChange}
                    placeholder="John Doe"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="customer_email"
                    className="form-control"
                    value={customer.customer_email}
                    onChange={handleCustomerChange}
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  name="address"
                  className="form-control"
                  value={customer.address}
                  onChange={handleCustomerChange}
                  placeholder="123 Main Street, City"
                />
              </div>

              <h5 className="fw-bold mb-3">Payment Information</h5>
              <div className="mb-3">
                <label className="form-label">Card Number</label>
                <input
                  type="text"
                  name="number"
                  className="form-control"
                  value={card.number}
                  onChange={handleCardChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Cardholder Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={card.name}
                    onChange={handleCardChange}
                    placeholder="John Doe"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label">Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    className="form-control"
                    value={card.expiry}
                    onChange={handleCardChange}
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label">CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    className="form-control"
                    value={card.cvv}
                    onChange={handleCardChange}
                    placeholder="***"
                    maxLength="3"
                  />
                </div>
              </div>

              <button
                className="btn btn-success w-100 mt-3 py-2 fw-bold"
                onClick={placeOrder}
              >
                Pay ${total.toFixed(2)} & Place Order
              </button>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3">Order Summary</h5>
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {cart.map((item, i) => (
                    <li
                      key={i}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <span>{item.name}</span>
                      <span className="fw-semibold">${item.price}</span>
                    </li>
                  ))}
                  <li className="list-group-item d-flex justify-content-between align-items-center fw-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
