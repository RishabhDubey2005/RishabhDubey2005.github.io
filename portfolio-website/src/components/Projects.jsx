const projects = [
  {
    title: 'Project One',
    description: 'A short description of the project and the problem it solves.',
    tech: ['React', 'Node.js'],
    link: 'https://github.com/RishabhDubey2005',
  },
  {
    title: 'Project Two',
    description: 'A short description of the project and the problem it solves.',
    tech: ['Python', 'Flask'],
    link: 'https://github.com/RishabhDubey2005',
  },
  {
    title: 'Project Three',
    description: 'A short description of the project and the problem it solves.',
    tech: ['JavaScript', 'CSS'],
    link: 'https://github.com/RishabhDubey2005',
  },
]

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.title} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tech">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a href={project.link} target="_blank" rel="noreferrer">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
