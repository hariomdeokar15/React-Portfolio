import { FaLinkedin, FaGithub, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="profile-section">
        <img
          src="https://via.placeholder.com/180"
          alt="profile"
          className="profile-img"
        />
        <h2 className="name">Hariom Deokar</h2>
        <span className="role">Frontend Developer</span>
      </div>

      <div className="line-divider"></div>

      <div className="social-icons">
        <a href="https://linkedin.com" target="_blank" className="icon-box">
          <FaLinkedin size={22} />
        </a>
        <a href="https://github.com" target="_blank" className="icon-box">
          <FaGithub size={22} />
        </a>
      </div>

      <div className="line-divider"></div>

      <div className="contact-section">
        <div className="contact-item">
          <MdEmail size={20} />
          <div>
            <p className="label">EMAIL</p>
            <p className="value">yourmail@gmail.com</p>
          </div>
        </div>

        <div className="contact-item">
          <FaPhoneAlt size={20} />
          <div>
            <p className="label">CONTACT</p>
            <p className="value">9876543210</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
