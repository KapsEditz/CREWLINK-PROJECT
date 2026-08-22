import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  FiArrowLeft, FiCheckSquare, FiSquare, FiPlus, FiTrash2, 
  FiUsers, FiCheckCircle, FiXCircle, FiClock, FiShield, FiBriefcase 
} from "react-icons/fi";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const fetchProject = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setProject(data);
      } else {
        toast.error("Failed to load project details.");
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching project:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const toastId = toast.loading("Adding task...");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${id}/tasks`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ title: newTaskTitle })
      });
      if (res.ok) {
        const updatedProject = await res.json();
        setProject(updatedProject);
        setNewTaskTitle("");
        toast.success("Task added successfully!", { id: toastId });
      } else {
        toast.error("Failed to add task.", { id: toastId });
      }
    } catch (err) {
      toast.error("Network error.", { id: toastId });
    }
  };

  const handleToggleTask = async (taskId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${id}/tasks/${taskId}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const updatedProject = await res.json();
        setProject(updatedProject);
      } else {
        toast.error("Failed to update task.");
      }
    } catch (err) {
      toast.error("Network error.");
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${id}/tasks/${taskId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const updatedProject = await res.json();
        setProject(updatedProject);
        toast.success("Task removed.");
      } else {
        toast.error("Failed to delete task.");
      }
    } catch (err) {
      toast.error("Network error.");
    }
  };

  // --- PROJECT DELETE HANDLER ---
  const handleDeleteProject = async () => {
    if (!window.confirm("Are you sure you want to delete this project? This action cannot be undone.")) return;

    const toastId = toast.loading("Deleting project...");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.ok) {
        toast.success("Project deleted successfully!", { id: toastId });
        navigate("/dashboard/projects"); // Redirect back to projects list
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to delete project.", { id: toastId });
      }
    } catch (err) {
      console.error("Network error:", err);
      toast.error("Network error while deleting project.", { id: toastId });
    }
  };

  const handleApproveApplicant = async (applicantId) => {
    const toastId = toast.loading("Approving applicant...");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${id}/approve`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ applicantId })
      });
      if (res.ok) {
        toast.success("Applicant added to crew!", { id: toastId });
        fetchProject();
      } else {
        toast.error("Failed to approve applicant.", { id: toastId });
      }
    } catch (err) {
      toast.error("Network error.", { id: toastId });
    }
  };

  const handleRejectApplicant = async (applicantId) => {
    const toastId = toast.loading("Rejecting applicant...");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/projects/${id}/reject`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ applicantId })
      });
      if (res.ok) {
        toast.success("Applicant rejected.", { id: toastId });
        fetchProject();
      } else {
        toast.error("Failed to reject applicant.", { id: toastId });
      }
    } catch (err) {
      toast.error("Network error.", { id: toastId });
    }
  };

  if (isLoading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", flexDirection: "column", gap: "1rem" }}>
        <div className="elite-loader"></div>
        <p style={{ color: "var(--text-muted)", fontFamily: "ui-monospace, monospace", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>Loading Project Workspace...</p>
        <style>{`
          .elite-loader { width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--border-color); border-top-color: var(--text-main); animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  if (!project) return <div style={{ padding: "3rem", color: "var(--danger)", textAlign: "center", fontFamily: "ui-monospace, monospace" }}>ERR: PROJECT_NOT_FOUND</div>;

  const totalTasks = project.tasks ? project.tasks.length : 0;
  const completedTasks = project.tasks ? project.tasks.filter(t => t.isCompleted).length : 0;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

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
        }
        .hud-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--text-muted), transparent); opacity: 0.15;
        }

        .data-mono {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-variant-numeric: tabular-nums;
        }

        .workspace-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 900px) {
          .workspace-grid { grid-template-columns: 1fr; }
        }

        .task-input-group {
          display: flex; gap: 0.75rem; background: var(--bg-color); 
          border: 1px solid var(--border-color); border-radius: 8px; padding: 0.4rem;
        }
        .task-input {
          background: transparent; border: none; color: var(--text-main); 
          outline: none; padding-left: 0.5rem; width: 100%; font-size: 0.9rem;
        }
        .task-input::placeholder { color: var(--text-muted); }

        .btn-action {
          background: var(--text-main); color: var(--bg-color); border: none;
          padding: 0.6rem 1.25rem; border-radius: 6px; font-weight: 600; font-size: 0.85rem;
          cursor: pointer; display: flex; align-items: center; gap: 0.5rem; transition: opacity 0.2s;
        }
        .btn-action:hover { opacity: 0.9; }

        .btn-delete-project {
          background: transparent;
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.3);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: all 0.2s;
        }
        .btn-delete-project:hover {
          background: #ef4444;
          color: #fff;
          border-color: #ef4444;
        }

        .btn-sm {
          padding: 0.4rem 0.75rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600; cursor: pointer;
          display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--border-color);
        }
        .btn-approve { background: #22c55e; color: #fff; border-color: #22c55e; }
        .btn-reject { background: transparent; color: var(--text-main); }
        .btn-reject:hover { background: var(--danger); color: #fff; border-color: var(--danger); }
      `}</style>

      {/* HEADER SECTION */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0, flexWrap: "wrap", gap: "1rem" }}>
        <button onClick={() => navigate(-1)} style={{ background: "none", border: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--text-muted)", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.2s", fontWeight: "500" }} onMouseOver={e=>e.currentTarget.style.color="var(--text-main)"} onMouseOut={e=>e.currentTarget.style.color="var(--text-muted)"}>
          <FiArrowLeft size={16} /> Back to Projects
        </button>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span className="data-mono" style={{ fontSize: "0.75rem", color: "var(--text-muted)", border: "1px solid var(--border-color)", padding: "4px 8px", borderRadius: "4px", background: "var(--card-bg)" }}>
            STATUS: {project.status ? project.status.toUpperCase() : "NEUTRAL"}
          </span>
          <button onClick={handleDeleteProject} className="btn-delete-project" title="Delete Project">
            <FiTrash2 size={14} /> Delete Project
          </button>
        </div>
      </div>

      {/* TITLE & PROGRESS BANNER */}
      <div className="hud-card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: "600", color: "var(--text-main)", margin: "0 0 0.5rem 0", letterSpacing: "-0.02em" }}>
              {project.title}
            </h1>
            <p className="data-mono" style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.85rem" }}>
              PUBLIC LISTING: {project.isPublic ? "ENABLED" : "DISABLED"}
            </p>
          </div>
          
          <div style={{ textAlign: "right" }}>
            <span className="data-mono" style={{ fontSize: "1.5rem", fontWeight: "600", color: "var(--text-main)" }}>
              {progressPercent}%
            </span>
            <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Progress</span>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ width: "100%", height: "6px", background: "var(--bg-color)", borderRadius: "3px", overflow: "hidden", border: "1px solid var(--border-color)" }}>
          <div style={{ width: `${progressPercent}%`, height: "100%", background: "var(--text-main)", transition: "width 0.4s ease" }}></div>
        </div>
      </div>

      <div className="workspace-grid">
        
        {/* LEFT COLUMN: TASKS MODULE */}
        <div className="hud-card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontSize: "1rem", fontWeight: "600", color: "var(--text-main)", margin: 0, display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <FiCheckSquare color="var(--accent-color)" /> Project Tasks ({completedTasks}/{totalTasks})
            </h2>
          </div>

          {/* Add task form */}
          <form onSubmit={handleAddTask} className="task-input-group">
            <input 
              type="text" 
              className="task-input"
              placeholder="Add a new task item..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
            <button type="submit" className="btn-action">
              <FiPlus size={16} /> Add
            </button>
          </form>

          {/* Task list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", maxHeight: "400px", overflowY: "auto" }}>
            {!project.tasks || project.tasks.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", textAlign: "center", padding: "2rem 0" }}>No tasks defined yet.</p>
            ) : (
              project.tasks.map(task => (
                <div key={task._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-color)", padding: "0.85rem 1rem", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                  <div 
                    onClick={() => handleToggleTask(task._id)}
                    style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer", flex: 1 }}
                  >
                    {task.isCompleted ? (
                      <FiCheckSquare size={18} color="#22c55e" />
                    ) : (
                      <FiSquare size={18} color="var(--text-muted)" />
                    )}
                    <span style={{ fontSize: "0.95rem", color: "var(--text-main)", textDecoration: task.isCompleted ? "line-through" : "none", opacity: task.isCompleted ? 0.6 : 1 }}>
                      {task.title}
                    </span>
                  </div>

                  <button onClick={() => handleDeleteTask(task._id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: "4px" }} title="Delete task">
                    <FiTrash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: TEAM & APPLICANTS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          {/* APPLICANTS */}
          <div className="hud-card" style={{ padding: "1.5rem" }}>
            <h2 style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--text-main)", margin: "0 0 1rem 0", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <FiUsers color="var(--accent-color)" /> Applicants ({project.applicants ? project.applicants.length : 0})
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {!project.applicants || project.applicants.length === 0 ? (
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", margin: 0 }}>No pending applications.</p>
              ) : (
                project.applicants.map(applicant => (
                  <div key={applicant._id || applicant} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-color)", padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <div style={{ width: "30px", height: "30px", borderRadius: "6px", background: "var(--card-bg)", border: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: "600" }}>
                        {applicant.name ? applicant.name[0].toUpperCase() : 'U'}
                      </div>
                      <span style={{ fontSize: "0.85rem", fontWeight: "500", color: "var(--text-main)" }}>
                        {applicant.name || "Freelancer"}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: "4px" }}>
                      <button onClick={() => handleApproveApplicant(applicant._id || applicant)} className="btn-sm btn-approve" title="Approve">
                        <FiCheckCircle size={14} />
                      </button>
                      <button onClick={() => handleRejectApplicant(applicant._id || applicant)} className="btn-sm btn-reject" title="Reject">
                        <FiXCircle size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* CREW MEMBERS */}
          <div className="hud-card" style={{ padding: "1.5rem" }}>
            <h2 style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--text-main)", margin: "0 0 1rem 0", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <FiShield color="var(--accent-color)" /> Active Crew ({project.crew ? project.crew.length : 0})
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {project.crew.map(member => (
                <div key={member._id || member} style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "var(--bg-color)", padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                  {member.avatar ? (
                    <img src={member.avatar} alt={member.name} style={{ width: "30px", height: "30px", borderRadius: "6px", objectFit: "cover", border: "1px solid var(--border-color)" }} />
                  ) : (
                    <div style={{ width: "30px", height: "30px", borderRadius: "6px", background: "var(--card-bg)", border: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: "600" }}>
                      {member.name ? member.name[0].toUpperCase() : 'M'}
                    </div>
                  )}
                  <span style={{ fontSize: "0.85rem", fontWeight: "500", color: "var(--text-main)" }}>
                    {member.name || "Crew Member"}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}