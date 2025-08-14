

import React, { useState } from "react";
import jsPDF from "jspdf";
import "./App.css";

export default function App() {
  const tabs = ["Personal", "Experience", "Education", "Skills", "Projects"];
  const [activeTab, setActiveTab] = useState(0);

  const [formData, setFormData] = useState({
    personal: { fullName: "", email: "", phone: "", location: "", summary: "" },
    experiences: [{ title: "", company: "", startDate: "", endDate: "" }],
    education: [{ school: "", program: "", startDate: "", endDate: "" }],
    skills: [""],
    projects: [{ name: "", description: "" }],
  });

  const handleInputChange = (section, index, field, value) => {
    setFormData((prev) => {
      const updated = { ...prev };
      if (Array.isArray(updated[section])) {
        updated[section][index][field] = value;
      } else {
        updated[section][field] = value;
      }
      return updated;
    });
  };

  const handleSkillChange = (index, value) => {
    setFormData((prev) => {
      const updated = { ...prev };
      updated.skills[index] = value;
      return updated;
    });
  };

  const addField = (section, emptyObject) => {
    setFormData((prev) => {
      const updated = { ...prev };
      updated[section].push(emptyObject);
      return updated;
    });
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("Resume", 10, 10);
    doc.setFontSize(12);
    doc.text(JSON.stringify(formData, null, 2), 10, 20);
    doc.save("resume.pdf");
  };

  const nextTab = () => {
    if (activeTab < tabs.length - 1) {
      setActiveTab(activeTab + 1);
    }
  };

  return (
    <div className="container">
      {/* Tabs */}
      <div className="tabs">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            className={activeTab === idx ? "tab active" : "tab"}
            onClick={() => setActiveTab(idx)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 0 && (
          <div>
            <input
              placeholder="Full Name"
              value={formData.personal.fullName}
              onChange={(e) =>
                handleInputChange("personal", null, "fullName", e.target.value)
              }
            />
            <input
              placeholder="Email"
              value={formData.personal.email}
              onChange={(e) =>
                handleInputChange("personal", null, "email", e.target.value)
              }
            />
            <input
              placeholder="Phone"
              value={formData.personal.phone}
              onChange={(e) =>
                handleInputChange("personal", null, "phone", e.target.value)
              }
            />
            <input
              placeholder="Location"
              value={formData.personal.location}
              onChange={(e) =>
                handleInputChange("personal", null, "location", e.target.value)
              }
            />
            <textarea
              placeholder="Summary"
              value={formData.personal.summary}
              onChange={(e) =>
                handleInputChange("personal", null, "summary", e.target.value)
              }
            />
          </div>
        )}

        {activeTab === 1 && (
          <div>
            {formData.experiences.map((exp, idx) => (
              <div key={idx}>
                <input
                  placeholder="Job Title"
                  value={exp.title}
                  onChange={(e) =>
                    handleInputChange("experiences", idx, "title", e.target.value)
                  }
                />
                <input
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) =>
                    handleInputChange("experiences", idx, "company", e.target.value)
                  }
                />
                <input
                  type="date"
                  value={exp.startDate}
                  onChange={(e) =>
                    handleInputChange("experiences", idx, "startDate", e.target.value)
                  }
                />
                <input
                  type="date"
                  value={exp.endDate}
                  onChange={(e) =>
                    handleInputChange("experiences", idx, "endDate", e.target.value)
                  }
                />
              </div>
            ))}
            <button onClick={() => addField("experiences", { title: "", company: "", startDate: "", endDate: "" })}>
              Add Experience
            </button>
          </div>
        )}

        {activeTab === 2 && (
          <div>
            {formData.education.map((edu, idx) => (
              <div key={idx}>
                <input
                  placeholder="School / University"
                  value={edu.school}
                  onChange={(e) =>
                    handleInputChange("education", idx, "school", e.target.value)
                  }
                />
                <input
                  placeholder="Program"
                  value={edu.program}
                  onChange={(e) =>
                    handleInputChange("education", idx, "program", e.target.value)
                  }
                />
                <input
                  type="date"
                  value={edu.startDate}
                  onChange={(e) =>
                    handleInputChange("education", idx, "startDate", e.target.value)
                  }
                />
                <input
                  type="date"
                  value={edu.endDate}
                  onChange={(e) =>
                    handleInputChange("education", idx, "endDate", e.target.value)
                  }
                />
              </div>
            ))}
            <button onClick={() => addField("education", { school: "", program: "", startDate: "", endDate: "" })}>
              Add Education
            </button>
          </div>
        )}

        {activeTab === 3 && (
          <div>
            {formData.skills.map((skill, idx) => (
              <div key={idx}>
                <input
                  placeholder="Skill"
                  value={skill}
                  onChange={(e) => handleSkillChange(idx, e.target.value)}
                />
              </div>
            ))}
            <button onClick={() => setFormData((prev) => ({ ...prev, skills: [...prev.skills, ""] }))}>
              Add Skill
            </button>
          </div>
        )}

        {activeTab === 4 && (
          <div>
            {formData.projects.map((proj, idx) => (
              <div key={idx}>
                <input
                  placeholder="Project Name"
                  value={proj.name}
                  onChange={(e) =>
                    handleInputChange("projects", idx, "name", e.target.value)
                  }
                />
                <textarea
                  placeholder="Project Description"
                  value={proj.description}
                  onChange={(e) =>
                    handleInputChange("projects", idx, "description", e.target.value)
                  }
                />
              </div>
            ))}
            <button onClick={() => addField("projects", { name: "", description: "" })}>
              Add Project
            </button>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="actions">
        <button onClick={generatePDF}>Generate PDF</button>
        {activeTab < tabs.length - 1 && <button onClick={nextTab}>Next</button>}
      </div>
    </div>
  );
}
