import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h3>CUSTOMER CARE</h3>

          <p>🕒 STORE HOURS</p>
          <span>11:00 - 8:00, Monday - Saturday</span>

          <p>📞 CALL US</p>
          <span>Contact Number</span>

          <p>✉ EMAIL US</p>
          <span>shoppingzone@gmail.com</span>
        </div>

        <div className="footer-section">
          <h3>HELP & INFORMATION</h3>

          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Frequently Asked Questions</a>
          <a href="#">Support</a>
          <a href="#">Contact us</a>
        </div>

        <div className="footer-section">
          <h3>STAY CONNECTED</h3>

          <p>Follow us on social media and stay up to date.</p>

          <div className="social-links">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShoppingZone. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;