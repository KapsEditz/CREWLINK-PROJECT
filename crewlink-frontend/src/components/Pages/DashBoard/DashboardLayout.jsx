import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { FiHome, FiFolder, FiUsers, FiSettings, FiLogOut, FiMenu, FiSearch, FiBriefcase } from "react-icons/fi";

import logoLight from "../../../assets/crewlink.png";
import logoDark from "../../../assets/crewlink2.png";
import CommandMenu from "./CommandMenu";
import "./dashboard.css";

export default function DashboardLayout() {
  const [isDark, setIsDark] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [isCmdOpen, setIsCmdOpen] = useState(false);

  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";
  const userRole = localStorage.getItem("userRole") || "creator";
  const userId = localStorage.getItem("userId");
  const userInitials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  // Theme Sync Logic
  useEffect(() => {
    setIsDark(document.body.classList.contains('dark-theme'));
    const observer = new MutationObserver(() => {
      setIsDark(document.body.classList.contains('dark-theme'));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Fetch Fresh Avatar strictly for the logged-in User ID
  useEffect(() => {
    if (userId) {
      fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/users/${userId}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.avatar) {
            setAvatarUrl(data.avatar);
          } else {
            setAvatarUrl(""); 
          }
        })
        .catch(err => console.error("Avatar fetch error:", err));
    }
  }, [userId]);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.body.className = newTheme ? 'dark-theme' : 'light-theme';
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashboard-app">

      <aside className={`dashboard-sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <img src={isDark ? logoDark : logoLight} alt="CrewLink" className="sidebar-logo" />
          <span className="sidebar-brand">CrewLink</span>
        </div>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item"><FiHome /> Overview</Link>
          
          {/* UPDATED: Projects is now visible to BOTH roles */}
          <Link to="/dashboard/projects" className="nav-item"><FiFolder /> Workspaces</Link>
          
          {/* UPDATED: Talent is strictly Creator-only */}
          {userRole === "creator" && (
            <Link to="/dashboard/talent" className="nav-item"><FiUsers /> Talent Directory</Link>
          )}
          
          {/* Job Board is strictly Freelancer-only */}
          {userRole === "freelancer" && (
            <Link to="/dashboard/jobs" className="nav-item"><FiBriefcase /> Job Board</Link>
          )}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/dashboard/settings" className="sidebar-link">
            <FiSettings /> <span>Settings</span>
          </NavLink>
          <button onClick={handleLogout} className="sidebar-link logout-btn">
            <FiLogOut /> <span>Log Out</span>
          </button>
        </div>
      </aside>

      {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}

      <main className="dashboard-main">

        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen(true)}>
              <FiMenu size={24} />
            </button>
            <h2 className="page-title">Workspace</h2>
          </div>

          <div className="topbar-right">

            {/* COMMAND MENU TRIGGER PILL */}
            <button className="cmd-trigger-btn" onClick={() => setIsCmdOpen(true)}>
              <FiSearch size={14} /> Search workspace... <span className="cmd-kbd">⌘K</span>
            </button>

            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {isDark ? (
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="M4.93 4.93l1.41 1.41"></path><path d="M17.66 17.66l1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="M4.93 19.07l1.41-1.41"></path><path d="M17.66 6.34l1.41-1.41"></path></svg>
              ) : (
                <svg className="theme-icon moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              )}
            </button>

            {/* TOP-RIGHT AVATAR */}
            <Link to="/dashboard/settings" title="Edit Profile" style={{ textDecoration: 'none' }}>
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--border-color)", cursor: "pointer", transition: "transform 0.2s" }} onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"} />
              ) : (
                <div className="user-avatar" style={{ cursor: "pointer", transition: "transform 0.2s", display: "flex", justifyContent: "center", alignItems: "center" }} onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}>
                  {userInitials}
                </div>
              )}
            </Link>

          </div>
        </header>

        <div className="dashboard-content-scroll">
          <div className="dashboard-content-container">
            <Outlet />
          </div>
        </div>

      </main>

      {/* COMMAND MENU MODAL */}
      <CommandMenu isOpen={isCmdOpen} onClose={() => setIsCmdOpen(false)} userRole={userRole} />
    </div>
  );
}