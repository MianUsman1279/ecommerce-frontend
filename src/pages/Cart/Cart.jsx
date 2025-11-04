import React, { useEffect, useState } from "react";

export default function Cart({ setCartCount }) {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
    setCartCount(storedCart.length);
  }, [setCartCount]);

  const handleRemove = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartCount(updatedCart.length);
  };

  if (cartItems.length === 0)
    return <h4 className="text-center my-5">Your cart is empty 🛒</h4>;

  return (
    <div className="container my-5">
      <h2 className="mb-4 fw-bold">Shopping Cart</h2>
      <div className="list-group">
        {cartItems.map((item, index) => (
          <div key={index} className="list-group-item d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3">
              <img
                src={item.image || "https://via.placeholder.com/80x80"}
                alt={item.name}
                className="rounded"
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
              <div>
                <h5 className="mb-1">{item.name}</h5>
                <p className="mb-0 text-muted">
                  Size: {item.size} | ${item.price}
                </p>
              </div>
            </div>

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => handleRemove(index)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="text-end mt-4">
        <h4>
          Total: $
          {cartItems.reduce((acc, item) => acc + Number(item.price), 0).toFixed(2)}
        </h4>
        <button className="btn btn-dark mt-3 px-5">Proceed to Checkout</button>
      </div>
    </div>
  );
}
