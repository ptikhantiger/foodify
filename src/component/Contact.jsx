import React, { useEffect, useState } from "react";
import "./Contact.css";

const ContactUs = () => {
  const [heroImage, setHeroImage] = useState("");
  const [storyImage, setStoryImage] = useState("");
  const [teamImages, setTeamImages] = useState([]);
  const [ctaImage, setCtaImage] = useState("");

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(
          "https://dummyjson.com/recipes?limit=3&skip=27"
        );
        const data = await res.json();
        const images = data.recipes.map((item) => item.image);

        setHeroImage(images[0]);
        setStoryImage(images[1]);
        setTeamImages([images[2], images[3], images[4]]);
        setCtaImage(images[4]);
      } catch (error) {
        console.error("Error fetching images:", error);
      }
    };

    fetchImages();
  }, []);
  ///
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Reset fields
    setFormData({ name: "", email: "", message: "" });
    // Show custom animated alert
    const alertBox = document.createElement("div");
    alertBox.className = "offer-alert stylish-alert";
    alertBox.innerHTML = `
      <span class="alert-icon">📧</span>
      <span class="alert-text"><b>Message sent!</b> Thank you for contacting us.</span>
    `;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.classList.add("fade-out"), 1700);
    setTimeout(() => alertBox.remove(), 2000);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <div>
            <h1 className="hero-title">
              Contact Us <span>Foodify</span>
            </h1>
          </div>
          <div>
            <h1>We're Here to Help! 🍔</h1>
          </div>
        </div>
      </section>

      <div className="foodify-contact-page">
        {/* HEADER */}
        <section className="foodify-contact-header">
          <h1 className="foodify-contact-title">📧 Get in Touch</h1>
          <p className="foodify-contact-subtitle">
            We’d love to hear from you — drop a message or visit us anytime!
          </p>
        </section>

        {/* CONTACT FORM + MAP */}
        <section className="foodify-contact-main">
          <div className="foodify-contact-container">
            {/* Form */}
            <form className="foodify-contact-form" onSubmit={handleSubmit}>
              <h2 className="foodify-form-heading">Send us a Message</h2>

              <div className="foodify-form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="foodify-form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="foodify-form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="foodify-submit-btn">
                Send Message
              </button>
            </form>

            {/* Map */}
            <div className="foodify-map-section">
              <iframe
                title="Foodify Islamabad Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.285567997257!2d73.05524717479609!3d33.68442277332274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df953e73fef2b9%3A0x84c63e6a7cb0678a!2sDomino's%20Pizza%20Islamabad!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactUs;
