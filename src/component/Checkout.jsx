import React, { useState, useEffect } from "react";
import "./Checkout.css";
import { Link } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const Checkout = ({ cart, clearCart }) => {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderInfo, setOrderInfo] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Calculate total price
  const totalPrice = cart.reduce((acc, item) => {
    const itemTotal =
      (item.finalPrice ?? item.basePrice ?? item.id + 5.99) *
      (item.quantity ?? 1);
    return acc + itemTotal;
  }, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value) => {
    setCustomer((prev) => ({ ...prev, phone: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const orderSnapshot = cart.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: (
        (item.finalPrice ?? item.basePrice ?? item.id + 5.99) * item.quantity
      ).toFixed(2),
      extras: item.extras || [],
    }));

    const orderData = {
      customer,
      cart: orderSnapshot,
      totalPrice: totalPrice.toFixed(2),
      shipping: 0,
      placedAt: new Date().toISOString(),
    };

    try {
      // ✅ Send only valid fields to DummyJSON API
      const payload = {
        title: `Order from ${customer.name}`,
        body: `Order placed at ${new Date().toLocaleString()} with total $${totalPrice.toFixed(
          2
        )}`,
        userId: 1,
      };

      const res = await fetch("https://dummyjson.com/posts/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      // Save order locally for tracking
      const savedOrder = {
        id: data.id || Math.floor(Date.now() / 1000),
        items: orderSnapshot,
        total: totalPrice.toFixed(2),
        customer,
        placedAt: orderData.placedAt,
      };

      localStorage.setItem("lastOrder", JSON.stringify(savedOrder));
      setOrderInfo(savedOrder);
      setOrderPlaced(true);
      clearCart();

      setTimeout(() => setOrderPlaced(false), 990000);
    } catch (err) {
      console.error("❌ Order failed:", err);
    }
  };

  // ✅ Order placed success page
  if (orderPlaced && orderInfo) {
    return (
      <div className="checkout-success">
        <div className="success-card">
          <div className="success-badge">🎉 Order Confirmed!</div>
          <h2>Thank you, {orderInfo.customer.name}</h2>
          <p>Your order #{orderInfo.id} has been successfully placed.</p>

          <div className="order-summary-card">
            {/* {orderInfo.items.map((it, index) => (
              <div key={index} className="summary-item">
                <div className="summary-item-left">
                  <strong>{it.name}</strong>
                  {it.extras?.length > 0 && (
                    <div className="extras-list">
                      {it.extras.map((ex, i) => (
                        <span key={i}>+ {ex.name}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="summary-item-right">
                  x{it.quantity} <span>${it.price}</span>
                </div>
              </div>
            ))} */}
            <div className="summary-total">
              <strong>Total:</strong> ${orderInfo.total}
            </div>
          </div>

          <div className="success-actions">
            <Link to="/track" className="btn-track">
              📦 Track Order
            </Link>
            <Link to="/menu" className="btn-menu">
              🍔 Today Offers
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ✅ Checkout form
  return (
    <div className="checkout-page">
      <div className="checkout-wrapper">
        <div className="checkout-left">
          <h2 className="checkout-heading">Checkout</h2>
          <form onSubmit={handleSubmit} className="checkout-form">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={customer.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="john@email.com"
              value={customer.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <PhoneInput
              country={"us"}
              value={customer.phone}
              onChange={handlePhoneChange}
              inputStyle={{
                width: "100%",
                borderRadius: "10px",
                border: "1px solid #ccc",
                padding: "10px 15px",
              }}
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="House #123, Main Street, City"
              value={customer.address}
              onChange={handleChange}
              required
            ></textarea>

            <div className="shipping-info">
              <p>
                🚚 <strong>Free Shipping</strong> on all orders above $20
              </p>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>
        </div>

        <div className="checkout-right">
          <h3 className="summary-heading">Your Order</h3>
          <div className="summary-box">
            {cart.map((item, index) => (
              <div key={index} className="summary-item">
                <div>
                  <strong>{item.name}</strong>
                  {item.extras?.length > 0 && (
                    <div className="extras-list">
                      {item.extras.map((ex, i) => (
                        <span key={i}>+ {ex.name}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  x{item.quantity}{" "}
                  <span>
                    $
                    {(
                      (item.finalPrice ?? item.basePrice ?? item.id + 5.99) *
                      item.quantity
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}

            <div className="summary-total">
              <strong>Total:</strong> ${totalPrice.toFixed(2)}
            </div>
            <p className="summary-note">Includes free delivery 🎁</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
