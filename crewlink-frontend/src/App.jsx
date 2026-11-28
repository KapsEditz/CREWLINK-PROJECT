import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/layouts/navbar";
import Home from "./components/home/home";
import Login from "./components/Pages/Login"; 
import Register from "./components/Pages/Register"; 

import DashboardLayout from "./components/Pages/Dashboard/DashboardLayout";
import Overview from "./components/Pages/Dashboard/Overview";
import TalentDirectory from "./components/Pages/Dashboard/TalentDirectory";
import ProtectedRoute from "./components/Pages/ProtectedRoute";
import ProjectDetail from "./components/Pages/Dashboard/ProjectDetail";
import JobBoard from "./components/Pages/Dashboard/JobBoard";
import FreelancerProfile from "./components/Pages/Dashboard/FreelancerProfile";
import Settings from "./components/Pages/Dashboard/Settings";
import Projects from "./components/Pages/Dashboard/Projects";
import CreatorProfile from "./components/Pages/Dashboard/CreatorProfile";

import "./global-aurora.css";

function App() {
  const location = useLocation();

  return (
    <div className="app-container">
      
      <div className="global-aurora-bg">
        <div className="global-blob blob-1"></div>
        <div className="global-blob blob-2"></div>
        <div className="global-blob blob-3"></div>
      </div>
      
      <style>{`
        .page-transition {
          animation: pageFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          width: 100%;
          height: 100%;
        }
        @keyframes pageFadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Toaster 
        position="bottom-right" 
        toastOptions={{
          style: { background: 'var(--card-bg)', color: 'var(--text-main)', borderRadius: '12px', border: '1px solid var(--border-color)', backdropFilter: 'blur(10px)' }
        }} 
      />

      <div key={location.pathname} className="page-transition">
        <Routes location={location}>  
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} /> 
          <Route path="/register" element={<Register />} />
          
          {/* BASE PROTECTED ROUTES (Common for Both Roles) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              
              <Route index element={<Overview />} />
              <Route path="settings" element={<Settings />} />
              <Route path="profile/:id" element={<FreelancerProfile />} />
              <Route path="creator/:id" element={<CreatorProfile />} />
              
              {/* MOVED: Projects are now common for both */}
              <Route path="projects" element={<Projects />} />
              <Route path="project/:id" element={<ProjectDetail />} /> 
              
              {/* CREATOR ONLY ROUTES */}
              <Route element={<ProtectedRoute allowedRoles={['creator']} />}>
                {/* MOVED: Talent Directory is now strictly for Creators */}
                <Route path="talent" element={<TalentDirectory />} />
              </Route>

              {/* FREELANCER ONLY ROUTES */}
              <Route element={<ProtectedRoute allowedRoles={['freelancer']} />}>
                <Route path="jobs" element={<JobBoard />} />
              </Route>

            </Route>
          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;