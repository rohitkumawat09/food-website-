import React from 'react';
import { FaConciergeBell, FaTruck, FaUtensils, FaPhoneAlt, FaStar, FaLeaf } from 'react-icons/fa';

const servicesData = [
  {
    icon: <FaUtensils />,
    title: "Delicious Food",
    description: "We serve freshly prepared and mouth-watering dishes that satisfy your soul.",
    cta: "Explore Menu"
  },
  {
    icon: <FaTruck />,
    title: "Fast Delivery",
    description: "Lightning-fast delivery ensures your food reaches you hot and fresh.",
    cta: "Order Now"
  },
  {
    icon: <FaConciergeBell />,
    title: "24/7 Availability",
    description: "Whether it's day or night, we’re always just one click away.",
    cta: "Contact Us"
  },
  {
    icon: <FaPhoneAlt />,
    title: "Customer Support",
    description: "Our support team is here for you—fast, friendly, and always helpful.",
    cta: "Get Support"
  },
  {
    icon: <FaStar />,
    title: "Top Rated",
    description: "Consistently rated 5 stars for our quality and service by thousands of happy customers.",
    cta: "Read Reviews"
  },
  {
    icon: <FaLeaf />,
    title: "Fresh Ingredients",
    description: "We use only fresh, organic, and locally sourced ingredients for a healthier meal.",
    cta: "Learn More"
  }
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-container">
        <h2 className="services-title">Our Premium Services</h2>
        <p className="services-subtitle">Experience the best food service in town with quality and care.</p>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <button className="service-btn">{service.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
