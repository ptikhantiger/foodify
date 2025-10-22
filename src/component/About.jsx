import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  const [heroImage, setHeroImage] = useState("");
  const [storyImage, setStoryImage] = useState("");
  const [teamImages, setTeamImages] = useState([]);
  const [ctaImage, setCtaImage] = useState("");

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch("https://dummyjson.com/recipes?limit=5");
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

  //

  const chefs = [
    {
      name: "Chef Gordon Ramsay",
      title: "Head Chef",
      img: "https://previews.123rf.com/images/ferli/ferli1212/ferli121200020/16800592-happy-smiling-male-chef-cooking-in-the-kitchen.jpg",
    },
    {
      name: "Chef Nigella Lawson",
      title: "Pastry Specialist",
      img: "https://www.shutterstock.com/image-photo/closeup-concentrated-male-chef-garnishing-260nw-178430753.jpg",
    },
    {
      name: "Chef Massimo Bottura",
      title: "Italian Cuisine Expert",
      img: "https://images.stockcake.com/public/0/c/0/0c067285-16c9-494c-9761-a4a434c53e50_large/chef-cooking-soup-stockcake.jpg",
    },
    {
      name: "Chef Heston Blumenthal",
      title: "Molecular Gastronomy",
      img: "https://images.stockcake.com/public/1/8/1/181b9381-fa05-4869-bcee-021454f2ed2b_medium/chef-cooking-meal-stockcake.jpg",
    },
  ];

  //
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      {/* === HERO SECTION === */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <div>
            <h1 className="hero-title">
              About <span>Foodify</span>
            </h1>
          </div>
          <div>
            <h1>Where taste meets perfection 🍔</h1>
          </div>
        </div>
      </section>

      {/* === OUR STORY === */}
      <section className="our-story section">
        <div className="container story-container">
          <div className="story-text">
            <h2>Our Story</h2>
            <p>
              Founded with a passion for food and technology,{" "}
              <strong>Foodify</strong> brings you the finest fast food crafted
              from the freshest ingredients. From juicy burgers to crispy fries,
              every bite is made with love and care. We believe food is more
              than a meal — it’s an experience.
            </p>
            <Link to="/menu" className="btn-primary">
              Explore Menu
            </Link>
          </div>
          <div className="story-img">
            {storyImage && <img src={storyImage} alt="Our Kitchen" />}
          </div>
        </div>
      </section>

      {/* === MISSION & VALUES === */}
      <section className="mission section">
        <div className="container">
          <h2 className="section-heading">Our Mission & Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <i className="fas fa-burger"></i>
              <h3>Quality</h3>
              <p>
                We serve nothing but the best — premium ingredients, freshly
                cooked every time.
              </p>
            </div>
            <div className="value-card">
              <i className="fas fa-heart"></i>
              <h3>Passion</h3>
              <p>
                Our chefs craft every meal with creativity, care, and culinary
                love.
              </p>
            </div>
            <div className="value-card">
              <i className="fas fa-handshake"></i>
              <h3>Commitment</h3>
              <p>
                Fast service, friendly smiles, and satisfaction in every order —
                that’s our promise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* === OUR TEAM === */}
      <section className="chefs-section">
        <div className="chefs-header">
          <h2>Our Master Chefs 👨‍🍳</h2>
          <p>
            Meet the culinary artists behind our mouth-watering dishes —
            blending passion, tradition, and creativity to serve perfection in
            every bite.
          </p>
        </div>

        <div className="chefs-grid">
          {chefs.map((chef, index) => (
            <div key={index} className="chef-card">
              <div className="chef-img-wrapper">
                <img src={chef.img} alt={chef.name} className="chef-img" />
              </div>
              <h3 className="chef-name">{chef.name}</h3>
              <p className="chef-title">{chef.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === CTA SECTION === */}
      <section
        className="cta-section"
        style={{ backgroundImage: `url(${ctaImage})` }}
      >
        <div className="overlay"></div>
        <div className="cta-content">
          <h2>Hungry Already?</h2>
          <br />
          <p>
            Order your favorites and enjoy mouthwatering flavors at your
            doorstep.
          </p>
          <br />
          <Link to="/menu" className="btn-primary">
            Order Now 🍟
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
