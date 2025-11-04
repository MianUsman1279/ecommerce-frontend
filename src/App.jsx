import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";

// 🏠 Pages
import Home from "./pages/Home/Home";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Login from "./pages/Login/Login";
import Signup from "./pages/Sighup/Signup";

// 🧩 Components
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

// ✅ Layout Component
function Layout({ children, cartCount }) {
  const location = useLocation();

  // ✅ Hide Navbar & Footer on login and signup pages
  const hideLayout =
    location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideLayout && <Navbar cartCount={cartCount} />}
      <main className="flex-grow-1">{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
}

// ✅ Main App Component
export default function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <BrowserRouter>
      <Layout cartCount={cartCount}>
        <Routes>
          <Route path="/" element={<Home setCartCount={setCartCount} />} />
          <Route path="/product/:id" element={<ProductDetail setCartCount={setCartCount} />} />
          <Route path="/cart" element={<Cart setCartCount={setCartCount} />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
