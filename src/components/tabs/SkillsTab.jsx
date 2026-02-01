import "./SkillsTab.css";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

function SkillsTab() {
  const skills = [
    { name: "HTML", level: 90, icon: <FaHtml5 /> },
    { name: "CSS", level: 85, icon: <FaCss3Alt /> },
    { name: "JavaScript", level: 70, icon: <FaJs /> },
    { name: "React JS", level: 65, icon: <FaReact /> },
    { name: "Bootstrap", level: 80, icon: <FaBootstrap /> },
    { name: "Tailwind CSS", level: 70, icon: <SiTailwindcss /> },
  ];

  return (
    <div className="skills-grid">
      {skills.map((skill, index) => (
        <div className="skill-card" key={index}>
          <div className="skill-icon">{skill.icon}</div>

          <h3 className="skill-title">{skill.name}</h3>

          <div className="skill-bar">
            <div
              className="skill-progress"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>

          <p className="skill-percent">{skill.level}%</p>
        </div>
      ))}
    </div>
  );
}

export default SkillsTab;
