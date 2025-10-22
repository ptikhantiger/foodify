import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = ({ cart, removeFromCart, updateQuantity, clearCart }) => {
  const navigate = useNavigate();

  const calculateItemTotal = (item) => {
    const base = Number(item.basePrice ?? item.id + 5);
    const extrasTotal = item.extras
      ? item.extras.reduce(
          (sum, ex) => sum + (ex.price || 0) * (ex.qty || 1),
          0
        )
      : 0;
    return (base + extrasTotal) * (item.quantity || 1);
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + calculateItemTotal(item),
    0
  );

  const handleQuantityChange = (e, item) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value > 0) updateQuantity(item.cartItemId, value);
  };

  return (
    <div className="cart-layout">
      <div className="cart-left">
        <h2 className="cart-heading">🛒 Your Orders Cart</h2>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty!</p>
            <br />
            <button className="btn-gold" onClick={() => navigate("/menu")}>
              🍔 Browse Menu
            </button>
          </div>
        ) : (
          <div className="cart-list">
            {cart.map((item) => {
              const itemTotal = calculateItemTotal(item);
              const base = Number(item.basePrice ?? item.id + 5);
              return (
                <div className="cart-card" key={item.cartItemId}>
                  <img src={item.image} alt={item.name} className="cart-img" />

                  <div className="cart-info">
                    <div className="cart-top">
                      <h3>{item.name}</h3>
                      <span className="item-price">${base.toFixed(2)}</span>
                    </div>

                    {item.extras?.length > 0 && (
                      <div className="extras">
                        {item.extras.map((ex, i) => (
                          <div key={i} className="extra-item">
                            <span>+ {ex.name}</span>
                            <span className="extra-cost">
                              +${(ex.price * (ex.qty || 1)).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="cart-bottom">
                      <div className="qty-control">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.cartItemId,
                              Math.max((item.quantity || 1) - 1, 1)
                            )
                          }
                        >
                          −
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          min="1"
                          onChange={(e) => handleQuantityChange(e, item)}
                        />
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.cartItemId,
                              (item.quantity || 1) + 1
                            )
                          }
                        >
                          +
                        </button>
                      </div>

                      <div className="item-total">${itemTotal.toFixed(2)}</div>
                    </div>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.cartItemId)}
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="cart-right">
          <div className="summary-box sticky-summary">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong className="free">Free 🚚</strong>
            </div>
            <hr />
            <div className="summary-row total">
              <span>Total</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            <div className="summary-actions">
              <button className="btn-clear" onClick={clearCart}>
                🧹 Clear Cart
              </button>
              <button
                className="btn-gold"
                onClick={() => navigate("/checkout")}
              >
                💳 Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
