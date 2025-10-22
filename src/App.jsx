import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Menu from "./component/Menu";
import Home from "./component/Home";
import Offers from "./component/Offers";
import Cart from "./component/Cart";
import Contact from "./component/Contact";
import About from "./component/About";
import Checkout from "./component/Checkout";
import Footer from "./component/Footer";
import OrderTrack from "./component/OrderTrack";
import { SearchProvider } from "./component/SearchContext";
import SearchPage from "./component/SearchPage";

function App() {
  //
  const [cart, setCart] = useState([]);

  // Load saved cart from localStorage once
  useEffect(() => {
    const saved = localStorage.getItem("cartItems");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCart(parsed);
      } catch (e) {
        setCart([]);
      }
    }
  }, []);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem("cartItems", JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  // Add to cart: merge only when id + options match, otherwise add new row
  const addToCart = (item) => {
    setCart((prev) => {
      const optsKey = item.selectedOptions
        ? JSON.stringify(item.selectedOptions)
        : "";
      const existing = prev.find(
        (x) =>
          x.id === item.id &&
          JSON.stringify(x.selectedOptions || "") === optsKey
      );
      if (existing) {
        return prev.map((x) =>
          x.id === item.id &&
          JSON.stringify(x.selectedOptions || "") === optsKey
            ? { ...x, quantity: (x.quantity || 1) + (item.quantity || 1) }
            : x
        );
      }
      const cartItem = {
        ...item,
        quantity: item.quantity || 1,
        cartItemId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      };
      return [...prev, cartItem];
    });
  };

  // Update quantity by cartItemId
  const updateQuantity = (cartItemId, qty) => {
    setCart((prev) =>
      prev.map((it) =>
        it.cartItemId === cartItemId ? { ...it, quantity: qty } : it
      )
    );
  };

  // Remove by cartItemId
  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((it) => it.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
    try {
      localStorage.removeItem("cartItems");
    } catch (e) {}
  };

  const cartCount = cart.reduce((acc, it) => acc + (it.quantity || 0), 0);

  return (
    <>
      <SearchProvider>
        <Navbar cartCount={cartCount} />
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/menu" element={<Menu addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
                clearCart={clearCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={<Checkout cart={cart} clearCart={clearCart} />}
          />
          <Route path="/offers" element={<Offers addToCart={addToCart} />} />
          <Route path="/track" element={<OrderTrack />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/search"
            element={<SearchPage addToCart={addToCart} />}
          />
        </Routes>
        <Footer />
      </SearchProvider>
    </>
  );
}

export default App;
