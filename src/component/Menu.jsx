// Menu.jsx (Final Fixed Functional)
import React, { useEffect, useState } from "react";
import "./Menu.css";
import ExtrasPopup from "./ExtrasPopup";

const Menu = ({ addToCart }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.recipes || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching recipes:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Open popup
  const openExtras = (recipe) => {
    const basePrice = Number(recipe.price || recipe.id + 5.99);
    setSelectedItem({ ...recipe, price: basePrice });
  };

  // Confirm extras (add to cart)
  const handleConfirmExtras = (cartItem) => {
    if (addToCart) addToCart(cartItem);

    // show toast/alert
    const alertBox = document.createElement("div");
    alertBox.className = "stylish-alert";
    alertBox.innerHTML = `
      <span class="alert-icon">🛒</span>
      <span class="alert-text"><b>${cartItem.name}</b> added to cart!</span>
    `;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.classList.add("fade-out"), 1700);
    setTimeout(() => alertBox.remove(), 2000);

    setSelectedItem(null);
  };

  // Cancel popup
  const handleCancelExtras = () => {
    setSelectedItem(null);
  };

  return (
    <section className="menu-section">
      <h2 className="menu-title">🍽️ Our Delicious Menu</h2>

      <div className="menu-grid">
        {loading ? (
          <div className="loading">🍳 Loading menu...</div>
        ) : (
          recipes.map((recipe) => (
            <div className="menu-card" key={recipe.id}>
              <div className="menu-img">
                <img src={recipe.image} alt={recipe.name} />
              </div>
              <div className="menu-info">
                <h3>{recipe.name}</h3>
                <p className="menu-desc">{recipe.cuisine}</p>
                <div className="menu-meta">
                  <span>⭐ {recipe.rating}</span>
                  <span className="price">
                    ${(recipe.price ?? recipe.id + 5).toFixed(2)}
                  </span>
                </div>
                <button className="add-btn" onClick={() => openExtras(recipe)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedItem && (
        <ExtrasPopup
          item={selectedItem}
          onCancel={handleCancelExtras}
          onConfirm={handleConfirmExtras}
        />
      )}
    </section>
  );
};

export default Menu;
