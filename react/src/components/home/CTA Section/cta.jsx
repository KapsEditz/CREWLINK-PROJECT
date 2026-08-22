import React from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast"; // Import toast for the notification
import "./cta.css";

export default function CTA() {
  const navigate = useNavigate();

  // Premium approach: Copy email to clipboard and notify the user
  const handleContactClick = () => {
    navigator.clipboard.writeText("hello@crewlink.com");
    toast.success("Email copied to clipboard!");
  };

  return (
    <section className="cta-section" id="cta">
      <div className="cta-container">

        <div className="cta-card">

          {/* Subtle inner lighting for the premium glass effect */}
          <div className="cta-glow glow-1"></div>
          <div className="cta-glow glow-2"></div>

          <div className="cta-content">
            <span className="cta-badge">Start Building Today</span>

            <h2 className="cta-title">
              Ready to Build Your <br />
              <span className="text-gradient">Dream Creative Team?</span>
            </h2>

            <p className="cta-subtitle">
              Join thousands of creators, designers, developers, and editors collaborating on amazing projects every day with CrewLink.
            </p>

            <div className="cta-buttons">
              <button onClick={() => navigate('/register')} className="btn-cta-primary">
                Get Started Free
              </button>
              
              {/* Updated Contact Button */}
              <button onClick={handleContactClick} className="btn-cta-secondary">
                Contact Us
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}