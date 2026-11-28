import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast"; 
import { FiVideo, FiBriefcase, FiUser, FiMail, FiLock, FiArrowRight, FiCheckCircle, FiArrowLeft } from "react-icons/fi";

import './register.css';

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("creator");
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [title, setTitle] = useState("");
  const [rate, setRate] = useState("");
  const [skills, setSkills] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const loadingToast = toast.loading("Creating your workspace...");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role, title, rate, skills })
      });

      const data = await response.json();
      toast.dismiss(loadingToast);

      if (response.ok) {
        localStorage.clear();
        localStorage.setItem("token", data.token);
        localStorage.setItem("userName", data.name);
        localStorage.setItem("userRole", data.role);
        localStorage.setItem("userId", data._id);

        toast.success("Workspace created successfully!");
        window.location.href = "/dashboard";
      } else {
        toast.error(data.error || "Registration failed");
        setIsLoading(false);
      }
    } catch (err) {
      console.error(err);
      toast.dismiss(loadingToast);
      toast.error("Registration failed. Is the server running?");
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        
        {/* Sleek Back Button */}
        <Link to="/" className="back-link">
          <FiArrowLeft size={16} /> Back to Home
        </Link>

        <div className="auth-header">
          <h2>Join CrewLink</h2>
          <p>Create your workspace account.</p>
        </div>

        <form className="auth-form" onSubmit={handleRegister}>
          
          {/* Role Selection (YC Style High-Contrast Cards) */}
          <div className="role-selection-wrapper">
            <label className="input-label">How will you use CrewLink?</label>
            <div className="role-grid">
              
              <div className={`role-card ${role === "creator" ? "active" : ""}`} onClick={() => setRole("creator")}>
                <FiVideo className="role-icon" />
                <h3>I'm a Creator</h3>
                <p>Hire talent and manage content.</p>
                {role === "creator" && <FiCheckCircle className="role-check" />}
              </div>

              <div className={`role-card ${role === "freelancer" ? "active" : ""}`} onClick={() => setRole("freelancer")}>
                <FiBriefcase className="role-icon" />
                <h3>I'm a Freelancer</h3>
                <p>Find jobs and get paid.</p>
                {role === "freelancer" && <FiCheckCircle className="role-check" />}
              </div>

            </div>
          </div>

          {/* Standard Inputs */}
          <div className="input-group">
            <FiUser className="input-icon" />
            <input type="text" className="auth-input" placeholder="Full Name" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="input-group">
            <FiMail className="input-icon" />
            <input type="email" className="auth-input" placeholder="work@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="input-group">
            <FiLock className="input-icon" />
            <input type="password" className="auth-input" placeholder="Create a strong password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {/* Dynamic Freelancer Fields */}
          {role === "freelancer" && (
            <div className="freelancer-setup-box">
              <p className="setup-label">Freelancer Profile Setup</p>

              <div className="freelancer-grid">
                <input type="text" className="auth-input no-icon" placeholder="Title (e.g. Video Editor)" required={role === "freelancer"} value={title} onChange={(e) => setTitle(e.target.value)} />

                <div className="rate-input-wrapper">
                  <span className="currency-symbol">$</span>
                  <input type="number" className="auth-input rate-input" placeholder="Rate/hr" required={role === "freelancer"} value={rate} onChange={(e) => setRate(e.target.value)} />
                </div>
              </div>

              <input type="text" className="auth-input no-icon" placeholder="Skills (e.g. Premiere Pro, Figma)" required={role === "freelancer"} value={skills} onChange={(e) => setSkills(e.target.value)} />
            </div>
          )}

          <button type="submit" disabled={isLoading} className="btn-auth-primary">
            {isLoading ? "Creating Workspace..." : "Create Account"} <FiArrowRight />
          </button>
        </form>

        <p className="auth-footer-text">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}