import React from "react";
import { FaUtensils } from "react-icons/fa";

import about1 from "./img/about-1.jpg";
import about2 from "./img/about-2.jpg";
import about3 from "./img/about-3.jpg";
import about4 from "./img/about-4.jpg";

const AboutPage = () => {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "40px", backgroundColor: "#fff" }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "40px", color: "#333" }}>About Us</h1>
        <h2 style={{ fontSize: "24px", color: "#e67e22" }}>
          Welcome to <b style={{ color: "#d35400" }}>Restaurant
</b> <FaUtensils />
        </h2>
        <p style={{ maxWidth: "700px", margin: "20px auto", color: "#555" }}>
          Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam
          et eos erat ipsum et lorem et sit, sed stet lorem sit.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "40px" }}>
        <img src={about1} alt="about1" style={{ width: "100%", borderRadius: "10px" }} />
        <img src={about2} alt="about2" style={{ width: "100%", borderRadius: "10px" }} />
        <img src={about3} alt="about3" style={{ width: "100%", borderRadius: "10px" }} />
        <img src={about4} alt="about4" style={{ width: "100%", borderRadius: "10px" }} />
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "60px", flexWrap: "wrap", marginBottom: "30px" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "48px", color: "#e67e22" }}>15</h1>
          <p style={{ fontSize: "18px", color: "#666" }}>Years of Experience</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "48px", color: "#e67e22" }}>50</h1>
          <p style={{ fontSize: "18px", color: "#666" }}>Popular Master Chefs</p>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <button
          style={{
            backgroundColor: "#e67e22",
            color: "#fff",
            padding: "12px 30px",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.3s ease"
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#cf711f")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#e67e22")}
        >
          Read More
        </button>
      </div>
    </div>
  );
};

export default AboutPage;
