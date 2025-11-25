import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import { getCartItemCount } from "./utils/cartUtils";
import About from "./pages/About/About";

import Payment from "./components/Payment/Payment";

function App() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Update cart count on mount and when cart changes
    const updateCartCount = () => {
      setCartCount(getCartItemCount());
    };
    updateCartCount();
    
    // Listen for cart updates
    window.addEventListener('storage', updateCartCount);
    return () => window.removeEventListener('storage', updateCartCount);
  }, []);

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar cartCount={cartCount} />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home setCartCount={setCartCount} />} />
            <Route 
              path="/product/:id" 
              element={<ProductDetail setCartCount={setCartCount} />} 
            />
            <Route 
              path="/cart" 
              element={<Cart setCartCount={setCartCount} />} 
            />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/about" element={<About />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/chargepayment" element={<Payment />} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
