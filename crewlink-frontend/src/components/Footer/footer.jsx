import React, { useState, useEffect } from "react";
import { FiTwitter, FiInstagram, FiLinkedin } from "react-icons/fi";

import logoLight from "../../assets/crewlink.png";
import logoDark from "../../assets/crewlink2.png";

import "./footer.css";

export default function Footer() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.body.classList.contains('dark-theme'));
    const observer = new MutationObserver(() => {
      setIsDark(document.body.classList.contains('dark-theme'));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        <div className="footer-top">
          
          <div className="footer-about">
            <div className="footer-brand">
              <img src={isDark ? logoDark : logoLight} alt="CrewLink" className="footer-logo" />
              <h2>CrewLink</h2>
            </div>
            <p>
              Find talented creators, build powerful teams, and manage creative projects from one unified platform.
            </p>
          </div>

          <div className="footer-links-wrapper">
            <div className="footer-links-col">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#testimonials">Reviews</a>
              <a href="#faq">FAQ</a>
            </div>

            <div className="footer-links-col">
              <h4>Company</h4>
              <a href="#hero">About Us</a>
              <a href="#cta">Contact</a>
              <a href="#cta">Careers</a>
            </div>

            <div className="footer-links-col">
              <h4>Resources</h4>
              <a href="#faq">Help Center</a>
              <a href="#cta">Community</a>
              <a href="#faq">Privacy Policy</a>
            </div>
          </div>
          
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CrewLink. All rights reserved.</p>
          
          <div className="social-links">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <FiTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}