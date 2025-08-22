import React from 'react'
import { IoCall } from "react-icons/io5";

import { FaTwitter } from "react-icons/fa";
import { IoBookSharp } from "react-icons/io5";
import { IoPlayCircle } from "react-icons/io5";
export const Footer = () => {
  return (

    <>
  <footer className="footer">
  <div className="footer-section">
    <h3>Company</h3>
    <ul>
      <li>➤ About Us</li>
      <li>➤ Contact Us</li>
      <li>➤ Reservation</li>
      <li>➤ Privacy Policy</li>
      <li>➤ Terms & Condition</li>
    </ul>
  </div>

  <div className="footer-section">
    <h3>Contact</h3>
    <p>📍 123 Street, New York, USA</p>
    <p><span><i><IoCall />
</i></span> +012 345 67890</p>
    <p>✉️ info@example.com</p>
    <div className="social-icons">
      <span><i><FaTwitter /></i></span>
      <span><i ><IoBookSharp />
</i></span>
      <span><i><IoPlayCircle />
</i></span>
      <span>💼</span>
    </div>
  </div>

  <div className="footer-section">
    <h3>Opening</h3>
    <p>Monday - Saturday<br/><span>09AM - 09PM</span></p>
    <p>Sunday<br/><span>10AM - 08PM</span></p>
  </div>

  <div className="footer-section">
    <h3>Newsletter</h3>
    <p>Dolor amet sit justo amet elitr clita ipsum elitr est.</p>
    <form>
      <input type="email" placeholder="Your email" />
      <button type="submit">SIGNUP</button>
    </form>
  </div>
</footer>

    </>
    
    
  )
}
