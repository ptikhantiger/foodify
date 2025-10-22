import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import ExtrasPopup from "./ExtrasPopup"; // ✅ added popup import

const Home = ({ addToCart }) => {
  const [slides, setSlides] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [recipes, setRecipes] = useState([]);
  const [deals, setDeals] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null); // ✅ track selected item

  // Fetch hero slides
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await fetch("https://dummyjson.com/recipes?limit=5");
        const data = await res.json();
        setSlides(data.recipes.map((item) => item.image));
      } catch (error) {
        console.error("Error fetching slides:", error);
      }
    };
    fetchSlides();
  }, []);

  // Fetch Chef’s Recommendations
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch("https://dummyjson.com/recipes?limit=6");
        const data = await res.json();
        setRecipes(data.recipes);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };
    fetchRecipes();
  }, []);

  // Fetch Daily Deals (fixed prices)
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const res = await fetch(
          "https://dummyjson.com/recipes?limit=3&skip=10"
        );
        const data = await res.json();
        setDeals(data.recipes);
      } catch (error) {
        console.error("Error fetching deals:", error);
      }
    };
    fetchDeals();
  }, []);

  // Auto hero slider
  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ✅ Open extras popup
  const openExtrasPopup = (item) => {
    const basePrice = Number(item.price || item.id + 10);
    setSelectedItem({ ...item, price: basePrice });
  };

  // ✅ Add to cart (after extras chosen)
  const handleConfirmExtras = (cartItem) => {
    if (addToCart) {
      addToCart(cartItem);
      const alertBox = document.createElement("div");
      alertBox.className = "stylish-alert";
      alertBox.innerHTML = `
        <span class="alert-icon">🛒</span>
        <span class="alert-text"><b>${cartItem.name}</b> added to cart!</span>
      `;
      document.body.appendChild(alertBox);
      setTimeout(() => alertBox.classList.add("fade-out"), 1700);
      setTimeout(() => alertBox.remove(), 2000);
    }
    setSelectedItem(null);
  };

  // ✅ Cancel popup
  const handleCancelExtras = () => {
    setSelectedItem(null);
  };

  return (
    <>
      <div className="home">
        {/* === HERO === */}
        <section className="hero full-vh">
          {slides.map((url, i) => (
            <div
              key={i}
              className={`slide ${i === activeIndex ? "active" : ""}`}
              style={{ backgroundImage: `url(${url})` }}
            ></div>
          ))}
          <div className="hero-gradient"></div>
          <div className="hero-content container">
            <div className="hero-intro">
              <h1 className="hero-title">
                Delicious Fast Food, Delivered Fresh 🍔
              </h1>
              <p className="hero-sub">
                Indulge in your favorite meals prepared with perfection — always
                hot, always fresh.
              </p>
              <div className="hero-actions">
                <Link to="/menu" className="btn btn-primary">
                  Explore Menu
                </Link>
                <Link to="/offers" className="btn btn-secondary">
                  View Daily Deals
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* === CHEF’S RECOMMENDATION === */}
        <section id="menu" className="section">
          <div className="container">
            <h2 className="section-heading">👨‍🍳 Chef’s Recommendations</h2>
            <p className="section-sub">
              Handpicked favorites from our master chefs.
            </p>
            <div className="grid cards-grid">
              {recipes.map((item) => (
                <div key={item.id} className="dish-card">
                  <div className="card-media">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{item.name}</h3>
                    <p className="muted">
                      {item.cuisine} | {item.difficulty}
                    </p>
                    <div className="card-footer">
                      <span className="price">${item.id + 10}</span>
                      <button
                        onClick={() => openExtrasPopup(item)} // ✅ now opens extras popup
                        className="btn-outline"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === DAILY DEALS === */}
        <section id="deals" className="section section-deals">
          <div className="container">
            <h2 className="section-heading">🔥 Daily Deals</h2>
            <p className="section-sub">
              Grab today’s golden offers — limited time, fixed price!
            </p>
            <div className="deals-grid">
              {deals.map((deal) => (
                <div key={deal.id} className="deal-card premium-glow">
                  <div className="deal-border"></div>
                  <img src={deal.image} alt={deal.name} className="deal-img" />
                  <div className="deal-body">
                    <h3 className="deal-title">{deal.name}</h3>
                    <p className="muted">Special Deal of the Day!</p>
                    <div className="deal-price">
                      <span className="new-price">
                        ${(deal.id + 15).toFixed(2)}
                      </span>
                    </div>
                    <div className="deal-actions">
                      <button
                        className="btn-outline"
                        onClick={() => openExtrasPopup(deal)} // ✅ popup added here too
                      >
                        Add to Cart
                      </button>
                      <Link to="/offers" className="btn-link">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ✅ Extras Popup */}
      {selectedItem && (
        <ExtrasPopup
          item={selectedItem}
          onCancel={handleCancelExtras}
          onConfirm={handleConfirmExtras}
        />
      )}
    </>
  );
};

export default Home;
