import React, { useState, useEffect } from "react";
import "./ExtrasPopup.css";

const ExtrasPopup = ({ item, onConfirm, onCancel }) => {
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [grandTotal, setGrandTotal] = useState(
    Number(item.price || item.basePrice || 0)
  );

  const extrasList = {
    toppings: [
      { name: "Extra Cheese", price: 2 },
      { name: "Spicy Mayo", price: 1 },
      { name: "Grilled Mushrooms", price: 1.5 },
    ],
    sauces: [
      { name: "Garlic Sauce", price: 1 },
      { name: "BBQ Sauce", price: 1 },
      { name: "Chili Sauce", price: 1 },
    ],
    drinks: [
      { name: "Coke", price: 3 },
      { name: "Pepsi", price: 3 },
      { name: "Fanta", price: 3 },
    ],
  };

  const toggleExtra = (extra) => {
    setSelectedExtras((prev) => {
      const exists = prev.find((ex) => ex.name === extra.name);
      return exists
        ? prev.filter((ex) => ex.name !== extra.name)
        : [...prev, extra];
    });
  };

  useEffect(() => {
    const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
    const base = Number(item.price || item.basePrice || 0);
    setGrandTotal(base + extrasTotal);
  }, [selectedExtras, item]);

  const handleConfirm = () => {
    const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
    const fullItem = {
      ...item,
      extras: selectedExtras,
      extrasTotal,
      finalPrice: Number(item.price || item.basePrice || 0) + extrasTotal,
    };
    onConfirm && onConfirm(fullItem);
  };

  return (
    <div className="extras-overlay">
      <div className="extras-popup">
        <div className="popup-header">
          <h2 className="extras-title">✨ Customize Your Order</h2>
          <p className="extras-subtitle">
            Base Price:{" "}
            <strong>
              ${Number(item.price || item.basePrice || 0).toFixed(2)}
            </strong>
          </p>
        </div>

        <div className="extras-section">
          <h3>🥓 Extra Toppings</h3>
          <div className="extras-options">
            {extrasList.toppings.map((extra) => (
              <button
                key={extra.name}
                className={`extra-btn ${
                  selectedExtras.some((e) => e.name === extra.name)
                    ? "selected"
                    : ""
                }`}
                onClick={() => toggleExtra(extra)}
              >
                {extra.name}{" "}
                <span className="extra-price">+${extra.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="extras-section">
          <h3>🍶 Sauces</h3>
          <div className="extras-options">
            {extrasList.sauces.map((extra) => (
              <button
                key={extra.name}
                className={`extra-btn ${
                  selectedExtras.some((e) => e.name === extra.name)
                    ? "selected"
                    : ""
                }`}
                onClick={() => toggleExtra(extra)}
              >
                {extra.name}{" "}
                <span className="extra-price">+${extra.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="extras-section">
          <h3>🥤 Drinks</h3>
          <div className="extras-options">
            {extrasList.drinks.map((extra) => (
              <button
                key={extra.name}
                className={`extra-btn ${
                  selectedExtras.some((e) => e.name === extra.name)
                    ? "selected"
                    : ""
                }`}
                onClick={() => toggleExtra(extra)}
              >
                {extra.name}{" "}
                <span className="extra-price">+${extra.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="extras-total">
          <h3>
            Grand Total: <span>${grandTotal.toFixed(2)}</span>
          </h3>
        </div>

        <div className="extras-actions">
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="confirm-btn" onClick={handleConfirm}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExtrasPopup;
