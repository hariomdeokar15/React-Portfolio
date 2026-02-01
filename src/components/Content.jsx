import { useState } from "react";
import "./Content.css";
import AboutTab from "./tabs/AboutTab";
import SkillsTab from "./tabs/SkillsTab";
import EducationTab from "./tabs/EducationTab";
import ProjectsTab from "./tabs/ProjectsTab";
import ContactTab from "./tabs/ContactTab";


function Content() {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <main className="main-content">
      {/* Tab Navigation */}
      <div className="tabs-container">
        <button
          className={activeTab === "about" ? "tab active" : "tab"}
          onClick={() => setActiveTab("about")}
        >
          About
        </button>
        <button
          className={activeTab === "skills" ? "tab active" : "tab"}
          onClick={() => setActiveTab("skills")}
        >
          Skills
        </button>
        <button
          className={activeTab === "education" ? "tab active" : "tab"}
          onClick={() => setActiveTab("education")}
        >
          Education
        </button>
        <button
          className={activeTab === "projects" ? "tab active" : "tab"}
          onClick={() => setActiveTab("projects")}
        >
          Projects
        </button>
        <button
          className={activeTab === "contact" ? "tab active" : "tab"}
          onClick={() => setActiveTab("contact")}
        >
          Contact
        </button>
      </div>

      {/* Dynamic Content Rendering */}
      <div className="content-wrapper">
        {activeTab === "about" && <AboutTab />}
        {activeTab === "skills" && <SkillsTab />}
        {activeTab === "education" && <EducationTab />}
        {activeTab === "projects" && <ProjectsTab />}
        {activeTab === "contact" && <ContactTab />}
      </div>
    </main>
  );
}

export default Content;
