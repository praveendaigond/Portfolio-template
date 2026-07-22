import './Projects.css';

const Projects = ({ userData }) => {
  const projects = userData.projects
    .filter(p => p.title && p.description)
    .map(p => ({
      title: p.title,
      description: p.description,
      tech: p.tech ? p.tech.split(',').map(t => t.trim()) : [],
      image: p.emoji || '💼'
    }));

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-emoji">{project.image}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <button className="project-btn">View Demo</button>
                <button className="project-btn">Source Code</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;