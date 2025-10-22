import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-overlay"></div>
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <h2 className="footer-logo">Foodify</h2>
          <p className="footer-tagline">
            Serving smiles with every bite — fresh, fast & flavorful!
          </p>
        </div>

        {/* Footer Links */}
        <div className="footer-links">
          <div className="footer-column">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/menu">Menu</Link>
              </li>
              <li>
                <Link to="/offers">Daily Deals</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Foodify</h4>
            <ul>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/menu">Explore more</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/offers">Offers</Link>
              </li>
            </ul>
          </div>

          {/* <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li>
                <Link to="/faq">FAQs</Link>
              </li>
              <li>
                <Link to="/contact">Help Center</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms of Service</Link>
              </li>
            </ul>
          </div> */}
        </div>

        {/* Social and Contact */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <Link to="/contact" className="social-icon facebook">
              <svg viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2v1.8h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12" />
              </svg>
            </Link>
            <Link to="/contact" className="social-icon instagram">
              <svg viewBox="0 0 24 24">
                <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm4.5-.9a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2z" />
              </svg>
            </Link>
            <Link to="/contact" className="social-icon twitter">
              <svg viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.26 4.26 0 0 0 1.88-2.36 8.53 8.53 0 0 1-2.7 1.03 4.25 4.25 0 0 0-7.24 3.87 12.05 12.05 0 0 1-8.75-4.44 4.25 4.25 0 0 0 1.32 5.67A4.18 4.18 0 0 1 3 9.9v.05a4.26 4.26 0 0 0 3.41 4.17 4.3 4.3 0 0 1-1.92.07 4.26 4.26 0 0 0 3.98 2.96A8.53 8.53 0 0 1 2 19.54a12.07 12.07 0 0 0 6.53 1.91c7.84 0 12.13-6.49 12.13-12.13v-.55A8.55 8.55 0 0 0 22.46 6z" />
              </svg>
            </Link>
          </div>
          <p className="contact-info">📞 +92 300 1234567</p>
          <p className="contact-info">📧 support@foodify.com</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Foodify. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
