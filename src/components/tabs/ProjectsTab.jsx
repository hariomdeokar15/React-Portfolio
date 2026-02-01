import "./ProjectsTab.css";

function ProjectsTab() {
  const projectList = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio built with React and modern UI components.",
      img: "https://via.placeholder.com/500x300",
      demo: "#",
      github: "#",
    },
    {
      title: "To-Do App",
      description: "A task management application with local storage support.",
      img: "https://via.placeholder.com/500x300",
      demo: "#",
      github: "#",
    },
    {
      title: "Weather App",
      description: "Weather forecast app consuming live API data.",
      img: "https://via.placeholder.com/500x300",
      demo: "#",
      github: "#",
    }
  ];

  return (
    <div className="projects-container">
      <h2 className="projects-heading">My Projects</h2>

      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <img className="project-img" src={project.img} alt={project.title} />

            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>

            <div className="project-buttons">
              <a href={project.demo} className="btn-demo" target="_blank">Live Demo</a>
              <a href={project.github} className="btn-code" target="_blank">Code</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectsTab;
