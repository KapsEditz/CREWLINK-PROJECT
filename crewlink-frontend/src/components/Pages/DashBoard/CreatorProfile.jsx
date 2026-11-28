import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiArrowLeft, FiMail, FiBriefcase, FiCheckCircle, FiStar, FiActivity, FiUsers } from "react-icons/fi";

export default function CreatorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/register`)
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setIsLoading(false);
      })
      .catch(err => {
        setIsLoading(false);
      });
  }, [id]);

  const handleContact = () => {
    if (!profile?.email) return;
    try {
      window.location.href = `mailto:${profile.email}?subject=Collaboration%20Inquiry&body=Hi%20${profile.name},`;
    } catch(e) {
      toast.error("Unable to open email client.");
    }
  };

  if (isLoading) return <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}><div className="elite-loader"></div></div>;
  if (!profile) return <div style={{ padding: "3rem", color: "var(--danger)", textAlign: "center" }}>ERR: CREATOR_NOT_FOUND</div>;

  const stats = profile.stats || { totalProjects: 0, activeProjects: 0, completedProjects: 0, totalCrewHired: 0 };

  return (
    <div className="futuristic-hud" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "1000px", margin: "0 auto", paddingBottom: "1rem" }}>
      
      <style>{`
        .hud-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; position: relative; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .hud-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, var(--text-muted), transparent); opacity: 0.15; }
        .data-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
        .profile-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; }
        @media (max-width: 768px) { .profile-grid { grid-template-columns: 1fr; } }
        .btn-outline { background: transparent; border: 1px solid var(--text-main); color: var(--text-main); padding: 0.75rem 1.5rem; border-radius: 8px; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.2s ease; display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
        .btn-outline:hover { background: var(--text-main); color: var(--bg-color); }
        .status-dot { width: 8px; height: 8px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 8px #22c55e; }
        .elite-loader { width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--border-color); border-top-color: var(--text-main); animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <button onClick={() => navigate(-1)} style={{ background: "none", border: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--text-muted)", cursor: "pointer", fontSize: "0.9rem", fontWeight: "500" }}>
          <FiArrowLeft size={16} /> Back
        </button>
        <span className="data-mono" style={{ fontSize: "0.75rem", color: "var(--text-muted)", border: "1px solid var(--border-color)", padding: "4px 8px", borderRadius: "4px", background: "var(--card-bg)" }}>
          CREATOR ID: {profile._id.substring(0, 8).toUpperCase()}
        </span>
      </div>

      <div className="profile-grid">
        
        {/* LEFT PANE */}
        <div className="hud-card" style={{ padding: "2.5rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <div style={{ position: "relative", marginBottom: "1.5rem" }}>
            {profile.avatar ? (
               <img src={profile.avatar} alt={profile.name} style={{ width: "120px", height: "120px", borderRadius: "12px", border: "1px solid var(--border-color)", objectFit: "cover", background: "var(--bg-color)", padding: "4px" }} />
            ) : (
               <div style={{ width: "120px", height: "120px", borderRadius: "12px", border: "1px solid var(--border-color)", background: "var(--bg-color)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: "600", color: "var(--text-main)" }}>
                 {profile.name ? profile.name[0].toUpperCase() : 'C'}
               </div>
            )}
            <div style={{ position: "absolute", bottom: "-4px", right: "-4px", background: "var(--card-bg)", padding: "4px", border: "1px solid var(--border-color)", borderRadius: "50%" }}>
              <div className="status-dot"></div>
            </div>
          </div>

          <h1 style={{ fontSize: "1.5rem", fontWeight: "600", color: "var(--text-main)", margin: "0 0 0.25rem 0", display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}>
            {profile.name} <FiCheckCircle size={16} color="var(--accent-color)" />
          </h1>
          <p className="data-mono" style={{ margin: "0 0 2rem 0", color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Project Creator / Agency</p>

          <button onClick={handleContact} className="btn-outline" style={{ width: "100%", marginBottom: "2rem" }}>
            <FiMail /> Contact Creator
          </button>

          <div style={{ width: "100%", textAlign: "left", background: "var(--bg-color)", padding: "1.25rem", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", paddingBottom: "0.75rem", borderBottom: "1px solid var(--border-color)" }}>
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: "600" }}>Total Operations</span>
              <span className="data-mono" style={{ fontSize: "0.85rem", color: "var(--text-main)", fontWeight: "600" }}>{stats.totalProjects}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: "600" }}>Crew Hired</span>
              <span className="data-mono" style={{ fontSize: "0.85rem", color: "var(--text-main)", fontWeight: "600" }}>{stats.totalCrewHired} Units</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANE (TELEMETRY METRICS) */}
        <div className="hud-card" style={{ padding: "2.5rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div>
            <h2 style={{ fontSize: "0.85rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
              <FiBriefcase color="var(--accent-color)" /> Brand / Agency Details
            </h2>
            <p style={{ fontSize: "1.1rem", color: "var(--text-main)", margin: 0, fontWeight: "500" }}>{profile.title || "Independent Creator Hub"}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div style={{ background: "var(--bg-color)", border: "1px solid var(--border-color)", padding: "1.25rem", borderRadius: "8px" }}>
              <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "500", marginBottom: "0.5rem" }}>Active Workspaces</span>
              <span className="data-mono" style={{ fontSize: "1.5rem", color: "var(--text-main)", fontWeight: "600", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <FiActivity size={18} color="var(--accent-color)" /> {stats.activeProjects}
              </span>
            </div>
            
            <div style={{ background: "var(--bg-color)", border: "1px solid var(--border-color)", padding: "1.25rem", borderRadius: "8px" }}>
              <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "500", marginBottom: "0.5rem" }}>Completed Operations</span>
              <span className="data-mono" style={{ fontSize: "1.5rem", color: "var(--success)", fontWeight: "600", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <FiCheckCircle size={18} /> {stats.completedProjects}
              </span>
            </div>
          </div>

          <div>
             <h2 style={{ fontSize: "0.85rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
              <FiMail color="var(--accent-color)" /> Direct Email
            </h2>
             <p className="data-mono" style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-main)" }}>{profile.email}</p>
          </div>
        </div>

      </div>
    </div>
  );
}