import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useGlobalSearch } from "./SearchContext";

const Navbar = ({ cartCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  ///

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        {/* ===== Logo ===== */}
        <div className="navbar-logo">
          <div>
            <img
              style={{ width: "45px" }}
              src="https://png.pngtree.com/png-vector/20220705/ourmid/pngtree-food-logo-png-image_5687686.png"
              alt=""
            />
          </div>
          <div style={{ marginLeft: "10px" }}>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <span className="logo-gradient">Foodify</span>
            </Link>
          </div>
        </div>

        {/* ===== Navigation Links ===== */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/menu" onClick={() => setMenuOpen(false)}>
            Menu
          </NavLink>
          <NavLink to="/offers" onClick={() => setMenuOpen(false)}>
            Offers
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <NavLink
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="cart-link"
          >
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </nav>

        <Link to="/cart" className="mobile-cart">
          🛒
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        {/* ===== Right Side (Hamburger + Mobile Cart) ===== */}
        <div className="right-side">
          <div className="menu-toggle" onClick={toggleMenu}>
            <div className={`bar ${menuOpen ? "rotate1" : ""}`}></div>
            <div className={`bar ${menuOpen ? "fade" : ""}`}></div>
            <div className={`bar ${menuOpen ? "rotate2" : ""}`}></div>
          </div>

          {/* 🛒 Mobile Cart Icon (always visible) */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
