function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Git"];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-chip" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
