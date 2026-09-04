import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import logoLight from '../../assets/crewlink.png'; 
import logoDark from '../../assets/crewlink2.png'; 

import './navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const navRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setIsMounted(true);
    document.body.className = isDarkMode ? 'dark-theme' : 'light-theme';
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    document.body.className = newTheme ? 'dark-theme' : 'light-theme';
  };

  // Simplified scroll listener: Only toggles the glass effect, never hides the navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const nav = navRef.current;
      
      if (!nav) return;

      // Handle Frosted Glass Background
      if (currentScrollY > 20) {
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav ref={navRef} className={`crewlink-navbar ${isMounted ? 'nav-enter' : ''}`}>
      <div className="navbar-container">
        
        <Link to="/" className="nav-brand" onClick={() => setIsMobileMenuOpen(false)}>
          <img src={isDarkMode ? logoDark : logoLight} alt="CrewLink" className="brand-logo" />
          <span className="brand-text">CrewLink</span>
        </Link>

        {/* Clean, unstyled text links */}
        <ul className="nav-links">
          <li><button onClick={() => scrollToSection('features')} className="clean-nav-link">Features</button></li>
          <li><button onClick={() => scrollToSection('how-it-works')} className="clean-nav-link">How It Works</button></li>
          <li><button onClick={() => scrollToSection('testimonials')} className="clean-nav-link">Reviews</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="clean-nav-link">FAQ</button></li>
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {isDarkMode ? (
              <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="M4.93 4.93l1.41 1.41"></path><path d="M17.66 17.66l1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="M4.93 19.07l1.41-1.41"></path><path d="M17.66 6.34l1.41-1.41"></path></svg>
            ) : (
              <svg className="theme-icon moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </button>

          <Link to="/login" className="btn-ghost">Log In</Link>
          <Link to="/register" className="btn-primary">Sign Up</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;