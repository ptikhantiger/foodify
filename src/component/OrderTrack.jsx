import React, { useEffect, useState } from "react";
import "./OrderTrack.css";
import { Link } from "react-router-dom";

const mockStatusTimeline = [
  { status: "Order Received", eta: "just now" },
  { status: "Preparing", eta: "10-15 mins" },
  { status: "Out for Delivery", eta: "25-35 mins" },
  { status: "Delivered", eta: "30-45 mins" },
];

const OrderTrack = () => {
  const [order, setOrder] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem("lastOrder");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        // Ensure numeric total
        parsed.total = Number(parsed.total || 0);
        parsed.items = parsed.items || parsed.cart || [];
        setOrder(parsed);
      } catch {
        setOrder(null);
      }
    }
  }, []);

  // Simulate progress timeline animation
  useEffect(() => {
    if (!order) return;
    const timers = [
      setTimeout(() => setCurrentStep(1), 3000),
      setTimeout(() => setCurrentStep(2), 10000),
      setTimeout(() => setCurrentStep(3), 20000),
    ];
    return () => timers.forEach((t) => clearTimeout(t));
  }, [order]);

  if (!order) {
    return (
      <div className="track-empty">
        <h2>No Recent Orders</h2>
        <p>We couldn't find a recent order. Place an order to track it here.</p>
        <Link to="/menu" className="btn btn-primary">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="track-container">
      <div className="track-card">
        <div className="track-header">
          <h2>Order Tracking</h2>
          <div className="track-id">Order #{order.id}</div>
        </div>

        <div className="track-customer">
          <div className="track-name">{order.customer?.name}</div>
          <div className="track-address">{order.customer?.address}</div>
          <div className="track-contact">
            {order.customer?.email && <span>📧 {order.customer.email}</span>}
            {order.customer?.phone && <span>📞 {order.customer.phone}</span>}
          </div>
        </div>

        <div className="track-timeline">
          {mockStatusTimeline.map((step, i) => (
            <div
              key={step.status}
              className={`timeline-step ${i <= currentStep ? "active" : ""}`}
            >
              <div className="step-dot" />
              <div className="step-info">
                <div className="step-title">{step.status}</div>
                <div className="step-eta">ETA: {step.eta}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="track-items">
          <h3>Ordered Items</h3>
          {order.items.map((it, index) => (
            <div key={index} className="track-item-row">
              <div>
                {it.name} x{it.quantity}
                {it.extras && it.extras.length > 0 && (
                  <div className="item-extras">
                    {it.extras.map((ex, i) => (
                      <span key={i} className="extra-item">
                        + {ex.name} (${ex.price})
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div>${Number(it.price || 0).toFixed(2)}</div>
            </div>
          ))}
          <div className="track-total">
            Total: ${Number(order.total || 0).toFixed(2)}
          </div>
          <div className="track-delivery">
            Estimated delivery: <strong>30-45 mins</strong>
          </div>
        </div>

        <div className="track-actions">
          <Link to="/menu" className="btn btn-primary">
            🍔 Back to Menu
          </Link>
          <Link to="/" className="btn btn-secondary">
            🏠 Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderTrack;
