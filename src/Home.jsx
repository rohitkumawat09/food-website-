import React, { useState } from "react";
import Hearo from "./img/hero.png";
import About1 from "./img/about-1.jpg";
import About2 from "./img/about-2.jpg";
import About3 from "./img/about-3.jpg";
import About4 from "./img/about-4.jpg";
import menu1 from "./img/menu-1.jpg";
import menu2 from "./img/menu-2.jpg";
import menu3 from "./img/menu-3.jpg";
import menu4 from "./img/menu-4.jpg";
import menu5 from "./img/menu-5.jpg";
import menu6 from "./img/menu-6.jpg";
import menu7 from "./img/menu-7.jpg";
import menu8 from "./img/menu-8.jpg";
import video from "./img/video.jpg";
import team1 from "./img/team-1.jpg";
import team2 from "./img/team-2.jpg";
import team3 from "./img/team-3.jpg";
import team4 from "./img/team-4.jpg";
import testimonial3 from "./img/testimonial-3.jpg";
import testimonial2 from "./img/testimonial-2.jpg";
import testimonial1 from "./img/testimonial-1.jpg";

import { FaUser, FaUtensils, FaCartPlus, FaHeadset } from "react-icons/fa";
import { RiCupFill } from "react-icons/ri";
import { FaBurger } from "react-icons/fa6";

export default function Home() {
  const [activeTab, setActiveTab] = useState("popular");

  const menuData = {
    popular: [
      { img: menu1, name: "Chicken Burger", desc: "Ipsum ipsum clita era", price: "$115" },
      { img: menu2, name: "Veg Sandwich", desc: "Delicious and fresh", price: "$90" },
      { img: menu3, name: "French Fries", desc: "Crispy and golden", price: "$60" },
      { img: menu4, name: "Grilled Sandwich", desc: "Tasty and healthy", price: "$100" },
       { img: menu5, name: "Grilled Chicken", desc: "Tasty grilled chicken", price: "$150" },
      { img: menu6, name: "Caesar Salad", desc: "Healthy and fresh", price: "$80" },
      { img: menu7, name: "Pasta Alfredo", desc: "Creamy pasta with herbs", price: "$120" },
      { img: menu8, name: "Fish Curry", desc: "Spicy and tangy", price: "$130" },
    ],
    lunch: [
      { img: menu5, name: "Grilled Chicken", desc: "Tasty grilled chicken", price: "$150" },
      { img: menu6, name: "Caesar Salad", desc: "Healthy and fresh", price: "$80" },
      { img: menu7, name: "Pasta Alfredo", desc: "Creamy pasta with herbs", price: "$120" },
      { img: menu8, name: "Fish Curry", desc: "Spicy and tangy", price: "$130" },
    ],
    dinner: [
      { img: menu7, name: "Steak", desc: "Juicy steak with sauce", price: "$200" },
      { img: menu8, name: "Pasta", desc: "Creamy pasta with veggies", price: "$120" },
      { img: menu3, name: "Mashed Potato", desc: "Smooth and buttery", price: "$70" },
      { img: menu4, name: "Veg Soup", desc: "Warm and healthy", price: "$50" },
    ],
  };

  return (
    <>
      <div className="main">
        <div className="backgundimg">
          <div className="good">
            <div className="text">
              <h1>Enjoy Our Delicious Meal</h1>
              <p>Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet</p>
              <div className="btn"><button>BOOK A Table</button></div>
            </div>
            <div className="rotateimge">
              <img src={Hearo} alt="" />
            </div>
          </div>
        </div>
 <div className="best">
    <div className="one">
    <span>

       <i><FaUser /></i>
    </span>
   

      <h1>Master Chefs
</h1>
<p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
    </div>
    <div className="two">
      <span><i><FaUtensils />
</i></span>
      <h1>Quality Food
</h1>
<p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
    </div>
    <div className="three">
      <span><i><FaCartPlus /></i></span>
      <h1>
Online Order</h1>
      <p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
    </div>
    <div className="four">
      <span>  <i><FaHeadset />
</i></span>
      <h1>
24/7 Service</h1>
      <p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
    </div>

  </div>

        <div className="top">
          <div className="dolor">
            <div className="part1"><img src={About1} alt="" /></div>
            <div className="part2"><img src={About2} alt="" /></div>
          </div>
          <div className="dolor">
            <div className="part1"><img src={About3} alt="" /></div>
            <div className="part2"><img src={About4} alt="" /></div>
          </div>

          <div className="Welcome">
            <h1>About Us</h1>
            <h1>Welcome to <span><FaUtensils /></span> Restaurant</h1>
            <div className="lorem">
              <p>Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos erat ipsum et lorem et sit, sed stet lorem sit.</p>
              <p className="dote">Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet</p>

              <div className="name">
                <div className="Years">
                  <div className="Experience"><h1>15</h1></div>
                  <div className="solid"><h3>Years of</h3><h1>Experience</h1></div>
                </div>

                <div className="Popular">
                  <div className="Experience"><h1>50</h1></div>
                  <div className="solid"><h3>Popular</h3><h1>MasterChefs</h1></div>
                </div>
              </div>

              <div className="btn2">
                <button>READ MORE</button>
              </div>
            </div>
          </div>
        </div>

        <section className="menu-section">
          <div className="section-title">
            <p>Food Menu</p>
            <h1>Most Popular Items</h1>
          </div>

          <div className="menu-tabs">
            <div
              className={`tab ${activeTab === "popular" ? "active" : ""}`}
              onClick={() => setActiveTab("popular")}
            >
              <RiCupFill /> Popular <span>Breakfast</span>
            </div>
            <div
              className={`tab ${activeTab === "lunch" ? "active" : ""}`}
              onClick={() => setActiveTab("lunch")}
            >
              <FaBurger /> Special <span>Lunch</span>
            </div>
            <div
              className={`tab ${activeTab === "dinner" ? "active" : ""}`}
              onClick={() => setActiveTab("dinner")}
            >
              <FaUtensils /> Lovely <span>Dinner</span>
            </div>
          </div>

          <div className="menu-items">
            {menuData[activeTab].map((item, index) => (
              <div className="menu-item" key={index}>
                <img src={item.img} alt="" />
                <div className="item-content">
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className="price">{item.price}</span>
              </div>
            ))}
          </div>
        </section>

       
   <section className="reservation">
  <div className="reservation-container">
    <div className="reservation-image">
      <img src={video} alt="Reservation Image" />
      <div className="video-play">
        <i className="fa-solid fa-play"></i>
      </div>
    </div>
    <div className="reservation-form">
      <h4 className="sub-heading">Reservation</h4>
      <h2 className="main-heading">Book A Table Online</h2>
      <form>
        <div className="form-row">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
        </div>
        <div className="form-row">
          <input type="datetime-local" required />
          <select>
            <option selected>People 1</option>
            <option>People 2</option>
            <option>People 3</option>
            <option>People 4</option>
          </select>
        </div>
        <textarea rows="4" placeholder="Special Request"></textarea>
        <button type="submit" className="btn-submit">BOOK NOW</button>
      </form>
    </div>
  </div>
</section>






<section className="chefs-section">
  <div className="section-title">
    <h5>Team Members</h5>
    <h2>Our Master Chefs</h2>
  </div>
  <div className="chefs-container">
    <div className="chef-card">
      <img src={team1} alt="Chef 1"/>
      <h3>Full Name</h3>
      <p>Designation</p>
   
    </div>

    <div className="chef-card">
      <img src={team2} alt="Chef 2"/>
      <h3>Full Name</h3>
      <p>Designation</p>
    </div>

    <div className="chef-card">
      <img src={team3} alt="Chef 3"/>
      <h3>Full Name</h3>
      <p>Designation</p>
    </div>

    <div className="chef-card">
      <img src={team4} alt="Chef 4"/>
      <h3>Full Name</h3>
      <p>Designation</p>
    </div>
  </div>
</section>



<section className="testimonial-section text-center py-5">
  <div className="container">
    <p className="testimonial-title">--- Testimonial ---</p>
    <h2>Our Clients Say!!!</h2>

    <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="testimonial-card h-100">
                <div className="quote">❝</div>
                <p>Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam.</p>
                <div className="d-flex align-items-center mt-4">
                  <img src={testimonial3} className="testimonial-img" alt="Client"/>
                  <div>
                    <h5 className="mb-0 fw-bold">Client Name</h5>
                    <small>Profession</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="testimonial-card h-100 active">
                <div className="quote">❝</div>
                <p>Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam.</p>
                <div className="d-flex align-items-center mt-4">
                  <img src={testimonial2} className="testimonial-img" alt="Client"/>
                  <div>
                    <h5 className="mb-0 fw-bold text-white">Client Name</h5>
                    <small className="text-white">Profession</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="testimonial-card h-100">
                <div className="quote">❝</div>
                <p>Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam.</p>
                <div className="d-flex align-items-center mt-4">
                  <img src={testimonial1} className="testimonial-img" alt="Client"/>
                  <div>
                    <h5 className="mb-0 fw-bold">Client Name</h5>
                    <small>Profession</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>

    
    </div>
  </div>
</section>
      </div>
    </>
  );
}





