import React, { useState } from "react";
import "./ResumeHelper.css";

export default function ResumeHelper() {
  const [activeTab, setActiveTab] = useState("personal");

  const renderTabContent = () => {
    switch (activeTab) {
      case "personal":
        return (
          <div className="tab-content">
            <label>Full Name</label>
            <input type="text" />
            <label>Email</label>
            <input type="email" />
            <label>Phone Number</label>
            <input type="text" />
            <label>Location</label>
            <input type="text" />
            <label>Summary</label>
            <textarea />
            <button className="next-btn" onClick={() => setActiveTab("experience")}>Next</button>
          </div>
        );
      case "education":
        return (
          <div className="tab-content">
            <label>School / University</label>
            <input type="text" />
            <label>Program</label>
            <input type="text" />
            <label>Start Date</label>
            <input type="date" />
            <label>End Date</label>
            <input type="date" />
            <button>Add Education</button>
          </div>
        );
      case "experience":
        return (
          <div className="tab-content">
            <label>Job Title</label>
            <input type="text" />
            <label>Company</label>
            <input type="text" />
            <label>Start Date</label>
            <input type="date" />
            <label>End Date</label>
            <input type="date" />
            <textarea placeholder="Description"></textarea>
            <button>Add Experience</button>
          </div>
        );
      case "skills":
        return (
          <div className="tab-content">
            <label>Skill</label>
            <input type="text" />
            <button>Add Skill</button>
          </div>
        );
      case "projects":
        return (
          <div className="tab-content">
            <label>Project Name</label>
            <input type="text" />
            <label>Project Description</label>
            <textarea />
            <button>Add Project</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="resume-container">
      <h1 className="header">Resume Helper</h1>
      <div className="tabs">
        <button className={activeTab === "personal" ? "active" : ""} onClick={() => setActiveTab("personal")}>Personal</button>
        <button className={activeTab === "education" ? "active" : ""} onClick={() => setActiveTab("education")}>Education</button>
        <button className={activeTab === "experience" ? "active" : ""} onClick={() => setActiveTab("experience")}>Experience</button>
        <button className={activeTab === "skills" ? "active" : ""} onClick={() => setActiveTab("skills")}>Skills</button>
        <button className={activeTab === "projects" ? "active" : ""} onClick={() => setActiveTab("projects")}>Projects</button>
      </div>
      {renderTabContent()}
      <button className="pdf-btn">Generate PDF</button>
    </div>
  );
}
