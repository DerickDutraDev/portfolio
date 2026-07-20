const timeline = [
  {
    period: '2024 — Present',
    company: 'Freelance Developer',
    role: 'Fullstack Development',
    location: 'Raul Soares, MG',
    description: 'Building web applications and providing development services for independent clients using React, TypeScript, Node.js, and Python.',
    color: 'rgb(99, 210, 255)',
    tech: ['react', 'typescript', 'nodedotjs', 'python'],
  },
  {
    period: '2023 — 2024',
    company: 'Freelance Developer',
    role: 'Fullstack Development',
    location: 'Matipó, MG',
    description: 'Developed and maintained web applications, REST APIs, and database solutions for small businesses and startups.',
    color: 'rgb(155, 93, 229)',
    tech: ['nodedotjs', 'typescript', 'postgresql', 'docker'],
  },
]

const education = [
  {
    school: 'Univértix',
    degree: 'Computer Science — Bachelor\'s',
    period: '2024 — 2028 · Matipó, MG',
    color: 'rgb(99, 210, 255)',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-dark experience-section">
      <div className="experience-header">
        <p className="section-label">/experience</p>
        <h2 className="experience-title">Career Journey</h2>
      </div>

      <div className="experience-layout">
        <div className="timeline">
          {timeline.map((item, i) => (
            <div key={i} className="timeline-entry">
              <div className="timeline-dot" style={{ backgroundColor: item.color }} />
              <p className="timeline-period">{item.period}</p>
              <h3 className="timeline-company">{item.company}</h3>
              <p className="timeline-role">{item.role}</p>
              <p className="timeline-desc">{item.description}</p>
              <div className="timeline-tech">
                {item.tech.map((t) => (
                  <img key={t} className="timeline-tech-icon" src={`https://cdn.simpleicons.org/${t}`} alt={t} loading="lazy" />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="education-sidebar">
          {education.map((edu, i) => (
            <div key={i} className="education-item" style={{ borderLeft: `2px solid ${edu.color}33` }}>
              <div className="education-icon" style={{ backgroundColor: edu.color }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                </svg>
              </div>
              <h4 className="education-school">{edu.school}</h4>
              <p className="education-degree">{edu.degree}</p>
              <p className="education-period">{edu.period}</p>
            </div>
          ))}

          <div className="origin-block">
            <div className="origin-dot" />
            <p className="origin-label">Origin</p>
            <p className="origin-value">Brazil</p>
          </div>
        </div>
      </div>
    </section>
  )
}
