import WorkOnSection from "./WorkOnSection";

function AboutTab() {
  return (
    <div className="about-tab">
      <h2 className="section-heading">About Me</h2>

      <p className="about-text">
        I'm an aspiring Frontend Developer from Pune with a strong interest in
        building visually appealing and user-friendly web applications.
        I enjoy transforming ideas into real projects and continuously improving
        my coding and problem-solving skills.
      </p>

      <button className="resume-btn">RESUME</button>

     <h2 className="work-title">I Work On</h2>
      <WorkOnSection />
    </div>
  );
}

export default AboutTab;
