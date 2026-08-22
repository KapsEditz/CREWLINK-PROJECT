import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // <-- Make sure useNavigate is imported
import toast from "react-hot-toast";
import { FiSearch, FiBriefcase, FiUserCheck, FiCheckCircle } from "react-icons/fi";

export default function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("userRole");
  const navigate = useNavigate(); // <-- Initialize navigate

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/jobs", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setJobs(data);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleApply = async (e, jobId) => {
    e.stopPropagation();
    const toastId = toast.loading("Submitting application...");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${jobId}/apply`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Application submitted successfully.", { id: toastId });
        fetchJobs();
      } else {
        toast.error(data.error || "Failed to submit application.", { id: toastId });
      }
    } catch (err) {
      toast.error("Network error.", { id: toastId });
    }
  };

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (job.owner?.name && job.owner.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", flexDirection: "column", gap: "1rem" }}>
        <div className="elite-loader"></div>
        <p style={{ color: "var(--text-muted)", fontFamily: "ui-monospace, monospace", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>Loading Job Board...</p>
        <style>{`
          .elite-loader { width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--border-color); border-top-color: var(--text-main); animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="futuristic-hud" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "1200px", margin: "0 auto", paddingBottom: "1rem" }}>
      
      <style>{`
        .hud-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.2s ease;
          display: flex;
          flex-direction: column;
        }
        
        .hud-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--text-muted), transparent); opacity: 0.15;
        }

        .hud-card.interactive:hover {
          border-color: var(--text-muted);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.04);
        }

        .data-mono {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-variant-numeric: tabular-nums;
        }

        .hud-scroll-area::-webkit-scrollbar { width: 4px; }
        .hud-scroll-area::-webkit-scrollbar-track { background: transparent; }
        .hud-scroll-area::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 4px; }
        .hud-scroll-area::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }

        .stagger-card { opacity: 0; animation: slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .search-input-group {
          display: flex; align-items: center; background: var(--bg-color); 
          border: 1px solid var(--border-color); border-radius: 8px; padding: 0.6rem 1rem;
          transition: border-color 0.2s ease; width: 320px;
        }
        .search-input-group:focus-within { border-color: var(--text-main); }
        .search-input {
          background: transparent; border: none; color: var(--text-main); 
          outline: none; margin-left: 0.75rem; width: 100%; font-size: 0.85rem;
        }
        .search-input::placeholder { color: var(--text-muted); }

        .btn-apply {
          width: 100%; padding: 0.75rem; border-radius: 8px; font-weight: 600; font-size: 0.85rem;
          cursor: pointer; display: flex; justify-content: center; align-items: center; gap: 0.5rem;
          transition: all 0.2s ease; border: 1px solid var(--border-color); background: transparent; color: var(--text-main);
        }
        .btn-apply:hover { background: var(--text-main); color: var(--bg-color); border-color: var(--text-main); }

        .btn-applied {
          width: 100%; padding: 0.75rem; border-radius: 8px; font-weight: 600; font-size: 0.85rem;
          display: flex; justify-content: center; align-items: center; gap: 0.5rem; border: 1px dashed var(--border-color);
          background: var(--bg-color); color: var(--text-muted); cursor: not-allowed;
        }

        .creator-link {
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .creator-link:hover {
          color: var(--accent-color) !important;
          text-decoration: underline;
        }
      `}</style>

      {/* HEADER & SEARCH */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: "0.5rem", flexShrink: 0, flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: "600", color: "var(--text-main)", margin: "0 0 0.5rem 0", letterSpacing: "-0.02em" }}>
            Open Opportunities
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", margin: 0 }}>
            Browse public projects and submit applications to join creator teams.
          </p>
        </div>

        <div className="search-input-group">
          <FiSearch size={16} color="var(--text-muted)" />
          <input 
            type="text" 
            className="search-input"
            placeholder="Search by title or creator..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* GRID */}
      <div className="hud-scroll-area" style={{ flex: 1, overflowY: "auto", paddingBottom: "2rem", paddingTop: "0.5rem" }}>
        {filteredJobs.length === 0 ? (
          <div className="hud-card stagger-card" style={{ padding: "6rem 2rem", textAlign: "center", border: "1px dashed var(--border-color)", alignItems: "center", justifyContent: "center", gap: "1rem", minHeight: "40vh" }}>
            <FiBriefcase size={32} style={{ color: "var(--text-muted)", opacity: 0.5 }} />
            <p style={{ fontSize: "1rem", margin: 0, fontWeight: "500", color: "var(--text-main)" }}>No open opportunities found</p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: 0 }}>Check back later for new public listings.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {filteredJobs.map((job, index) => {
              const hasApplied = job.applicants && job.applicants.includes(userId);
              const isOwner = job.owner?._id === userId;
              const creatorId = job.owner?._id;

              return (
                <div 
                  key={job._id}
                  className="hud-card stagger-card"
                  style={{ padding: "1.5rem", animationDelay: `${index * 0.03}s` }}
                >
                  
                  {/* CARD HEADER - CLICKABLE CREATOR INFO */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
                    <div 
                      onClick={() => creatorId && navigate(`/dashboard/creator/${creatorId}`)}
                      className="creator-link"
                      style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
                      title="View Creator Profile"
                    >
                      {job.owner?.avatar ? (
                        <img src={job.owner.avatar} alt={job.owner.name} style={{ width: "40px", height: "40px", borderRadius: "8px", objectFit: "cover", border: "1px solid var(--border-color)" }} />
                      ) : (
                        <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "var(--bg-color)", border: "1px solid var(--border-color)", color: "var(--text-main)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "600", fontSize: "0.9rem" }}>
                          {job.owner?.name ? job.owner.name[0].toUpperCase() : 'C'}
                        </div>
                      )}
                      <div>
                        <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "500" }}>Creator</span>
                        <span style={{ fontSize: "0.9rem", color: "var(--text-main)", fontWeight: "600" }}>{job.owner?.name || "Anonymous"}</span>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "4px 8px", borderRadius: "4px", border: "1px solid var(--border-color)", background: "var(--bg-color)" }}>
                      <span className="data-mono" style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontWeight: "600" }}>
                        PUBLIC
                      </span>
                    </div>
                  </div>

                  {/* IDENTIFICATION */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "1.1rem", fontWeight: "600", color: "var(--text-main)" }}>
                      {job.title}
                    </h3>
                    <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      {job.tasks ? `${job.tasks.length} task items defined` : "Active collaboration opportunity"}
                    </p>
                  </div>

                  {/* ACTION */}
                  <div style={{ marginTop: "auto" }}>
                    {isOwner ? (
                      <button className="btn-applied" disabled>
                        Your Listing
                      </button>
                    ) : hasApplied ? (
                      <button className="btn-applied" disabled>
                        <FiCheckCircle size={14} color="#22c55e" /> Application Submitted
                      </button>
                    ) : userRole === "creator" ? (
                      <button className="btn-applied" disabled>
                        Freelancer Only
                      </button>
                    ) : (
                      <button onClick={(e) => handleApply(e, job._id)} className="btn-apply">
                        <FiUserCheck size={14} /> Apply to Join
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}