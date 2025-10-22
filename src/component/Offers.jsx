import React, { useEffect, useState } from "react";
import "./Offers.css";
import ExtrasPopup from "./ExtrasPopup";

const Offers = ({ addToCart }) => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState(null); // for popup

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const response = await fetch("https://dummyjson.com/recipes");
        const data = await response.json();
        setOffers(data.recipes.slice(0, 12));
      } catch (error) {
        console.error("Error fetching offers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
    window.scrollTo(0, 0);
  }, []);

  // open toppings popup when Add to Cart clicked
  const handleAddToCart = (offer) => {
    const basePrice = (offer.caloriesPerServing / 15).toFixed(2);
    const discount = 0.2;
    const discountedPrice = (basePrice * (1 - discount)).toFixed(2);
    setSelectedOffer({ ...offer, price: Number(discountedPrice) });
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // after user confirms extras
  const handleConfirmExtras = (cartItem) => {
    if (addToCart) addToCart(cartItem);

    // success alert animation
    const alertBox = document.createElement("div");
    alertBox.className = "stylish-alert";
    alertBox.innerHTML = `
      <span class="alert-icon">🛒</span>
      <span class="alert-text"><b>${cartItem.name}</b> added with extras!</span>
    `;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.classList.add("fade-out"), 1700);
    setTimeout(() => alertBox.remove(), 2000);

    setSelectedOffer(null);
  };

  if (loading) {
    return <div className="offers-loading">Loading exclusive deals...</div>;
  }

  return (
    <div className="offers-pro-container">
      <div className="offers-pro-header">
        <h1 className="offers-pro-title">🍽️ Foodify Exclusive Deals</h1>
        <p className="offers-pro-subtitle">
          Discover the best discounts and limited-time offers curated for food
          lovers!
        </p>
      </div>

      <div className="offers-pro-grid">
        {offers.map((offer) => {
          const originalPrice = (offer.caloriesPerServing / 15).toFixed(2);
          const discount = 0.2;
          const discountedPrice = (originalPrice * (1 - discount)).toFixed(2);
          return (
            <div key={offer.id} className="offers-pro-card">
              <div className="offers-pro-img-wrap">
                <img
                  src={offer.image}
                  alt={offer.name}
                  className="offers-pro-img"
                />
                <span className="offers-pro-badge">Deal</span>
              </div>

              <div className="offers-pro-details">
                <h3 className="offers-pro-name">{offer.name}</h3>
                <p className="offers-pro-cuisine">{offer.cuisine}</p>

                <div className="offers-pro-pricing">
                  <span className="offers-pro-price">
                    ${discountedPrice}{" "}
                    <span className="offers-pro-currency">USD</span>
                  </span>
                  <span className="offers-pro-original">
                    ${originalPrice} USD
                  </span>
                  <span className="offers-pro-discount">20% OFF</span>
                </div>

                <button
                  className="offers-pro-btn"
                  onClick={() => handleAddToCart(offer)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedOffer && (
        <ExtrasPopup
          item={selectedOffer}
          onConfirm={handleConfirmExtras}
          onCancel={() => setSelectedOffer(null)}
        />
      )}
    </div>
  );
};

export default Offers;
