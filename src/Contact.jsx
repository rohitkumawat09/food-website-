import React from 'react';

export const Contact = () => {
  return (
    <>
    
      <div className="container">
        <div className="section-title">Contact Us</div>
        <h2>Contact For Any Query</h2>

        <div className="contact-info">
          <div>
            <a className="nav-link1" href="Booking.html">Booking</a>
            <p>book@example.com</p>
          </div>
          <div>
            <a className="nav-link1" href="General.html">General</a>
            <p>info@example.com</p>
          </div>
          <div>
            <a className="nav-link1" href="Technical.html">Technical</a>
            <p>tech@example.com</p>
          </div>
        </div>

        <div className="contact-form-map">
          <div className="map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23429.50273170302!2d75.76289787707765!3d26.87454295683603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4491196456b%3A0xca903912a9a8d596!2z4KSX4KWL4KSq4KS-4KSyIOCkquClguCksOCkviDgpK7gpYvgpKEsIOCknOCkr-CkquClgeCksCwg4KSw4KS-4KSc4KS44KWN4KSl4KS-4KSo!5e1!3m2!1shi!2sin!4v1748016417673!5m2!1shi!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="form">
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="text" placeholder="Subject" required />
              <textarea rows="5" placeholder="Message" required></textarea>
              <button type="submit">SEND MESSAGE</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
