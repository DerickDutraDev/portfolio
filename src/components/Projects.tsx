const projects = [
  {
    title: 'Featured Project',
    description: 'Description of your main project. Replace this text with details of your most important project and the problems it solves.',
    tech: ['React', 'TypeScript', 'Node.js'],
    link: 'https://github.com/DerickDutraDev',
  },
  {
    title: 'Fullstack Project',
    description: 'Another interesting project that showcases your fullstack skills. Add details about what it does and the technologies used.',
    tech: ['Python', 'React', 'PostgreSQL'],
    link: 'https://github.com/DerickDutraDev',
  },
  {
    title: 'Backend Project',
    description: 'A backend-focused project demonstrating your expertise in APIs, databases, and software architecture.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/DerickDutraDev',
  },
  {
    title: 'Frontend Project',
    description: 'A frontend-focused project with a modern, responsive, and accessible interface for all devices.',
    tech: ['React', 'CSS', 'TypeScript'],
    link: 'https://github.com/DerickDutraDev',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-dark projects-section">
      <div className="projects-inner">
        <span className="section-label">/projects</span>
        <h2 className="projects-title">My Projects</h2>
        <p className="projects-subtitle">
          A selection of my personal and academic projects.
        </p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <a
              key={i}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="project-card"
            >
              <h3 className="project-card-title">{p.title}</h3>
              <p className="project-card-desc">{p.description}</p>
              <div className="project-card-tech">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <span className="project-card-link">
                View project <span className="arrow">→</span>
              </span>
            </a>
          ))}
        </div>

        <div className="projects-view-all">
          <a
            href="https://github.com/DerickDutraDev"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
          >
            View all projects <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
