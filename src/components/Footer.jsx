import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <h2 className="footer-logo">DASV<span>SI</span></h2>
          <p className="footer-tagline">
            Turn information into understanding.
            Discover connections. Make smarter decisions.
          </p>

          <div className="footer-socials">
            <a href="#">X</a>
            <a href="#">in</a>
            <a href="#">GitHub</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>PLATFORM</h4>
          <a href="#">Overview</a>
          <a href="#">How it works</a>
          <a href="#">Pricing</a>
          <a href="#">Features</a>
        </div>

        <div className="footer-column">
          <h4>RESOURCES</h4>
          <a href="#">Documentation</a>
          <a href="#">Help center</a>
          <a href="#">FAQs</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-column">
          <h4>COMPANY</h4>
          <a href="#">About us</a>
          <a href="#">Careers</a>
          <a href="#">Privacy policy</a>
          <a href="#">Terms of service</a>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 DASVSI. All rights reserved.</span>

        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>

        <span className="footer-status">
          <span className="footer-status-dot"></span>
          All systems operational
        </span>
      </div>
    </footer>
  );
}

export default Footer;