import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact } from "react-icons/fa";
import "./WorkOnSection.css";

function WorkOnSection() {
  return (
    <div className="workon-grid">
      <div className="work-card">
        <FaHtml5 className="work-icon" />
        <div>
          <h3 className="work-title">HTML</h3>
          <p className="work-desc">Semantic and accessible structure</p>
        </div>
      </div>

      <div className="work-card">
        <FaCss3Alt className="work-icon" />
        <div>
          <h3 className="work-title">CSS</h3>
          <p className="work-desc">Responsive & modern UI design</p>
        </div>
      </div>

      <div className="work-card">
        <FaJsSquare className="work-icon" />
        <div>
          <h3 className="work-title">JavaScript</h3>
          <p className="work-desc">Functional & interactive logic</p>
        </div>
      </div>

      <div className="work-card">
        <FaReact className="work-icon" />
        <div>
          <h3 className="work-title">React JS</h3>
          <p className="work-desc">Component-based modern frontend</p>
        </div>
      </div>
    </div>
  );
}

export default WorkOnSection;
