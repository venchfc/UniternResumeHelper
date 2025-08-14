import React, { useState } from "react";
import "./resume-helper.css";

const TABS = ["Personal", "Experience", "Education", "Skills", "Projects"];

export default function ResumeHelper() {
  const [active, setActive] = useState("Personal");

  // Form state (UI only for now)
  const [fullName, setFullName] = useState("");
  const [position, setPosition] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [experiences, setExperiences] = useState([]);

  const addExperience = () => {
    if (!startDate || !endDate || !jobDesc) return;
    setExperiences(prev => [...prev, { startDate, endDate, jobDesc }]);
    setStartDate("");
    setEndDate("");
    setJobDesc("");
  };

  const generatePdfUiOnly = () => {
    alert("Generate PDF (UI only for now). We'll wire this later.");
  };

  return (
    <div className="rh-page">
      {/* Header */}
      <div className="rh-header">
        <div className="rh-title">Resume Helper</div>
      </div>

      {/* Tabs */}
      <div className="rh-tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`rh-tab ${active === tab ? "active" : ""}`}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="rh-body">
        {/* Left: form */}
        <div className="rh-left">
          {active === "Personal" && (
            <div className="rh-card">
              <div className="rh-section-title">Personal</div>

              <label className="rh-label">Full Name</label>
              <input
                className="rh-input"
                placeholder="Juan Dela Cruz"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />

              <label className="rh-label">Position</label>
              <input
                className="rh-input"
                placeholder="Software Engineer"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
              />

              <div className="rh-row">
                <div className="rh-col">
                  <label className="rh-label">Start Date</label>
                  <input
                    type="date"
                    className="rh-input"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="rh-col">
                  <label className="rh-label">End Date</label>
                  <input
                    type="date"
                    className="rh-input"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              <label className="rh-label">Job Description</label>
              <textarea
                className="rh-textarea"
                placeholder="Job Description..."
                rows={4}
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
              />

              <button className="rh-btn rh-btn-danger" onClick={addExperience}>
                + Add Experience
              </button>
            </div>
          )}

          {active !== "Personal" && (
            <div className="rh-card rh-placeholder">
              <div className="rh-section-title">{active}</div>
              <div className="rh-muted">This section’s UI will be added next.</div>
            </div>
          )}
        </div>

        {/* Right: preview */}
        <div className="rh-right">
          <div className="rh-preview">
            <div className="rh-preview-header">
              <div className="rh-preview-name">
                {fullName || "Your Name"}
              </div>
              <div className="rh-preview-position">
                {position || "Position"}
              </div>
            </div>

            <div className="rh-preview-section">
              <div className="rh-preview-section-title">Experience</div>
              {experiences.length === 0 ? (
                <div className="rh-muted">No experiences added yet.</div>
              ) : (
                <ul className="rh-exp-list">
                  {experiences.map((exp, idx) => (
                    <li key={idx} className="rh-exp-item">
                      <div className="rh-exp-dates">
                        {exp.startDate} — {exp.endDate}
                      </div>
                      <div className="rh-exp-desc">{exp.jobDesc}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="rh-actions">
            <button className="rh-btn rh-btn-danger" onClick={generatePdfUiOnly}>
              📄 Generate PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
