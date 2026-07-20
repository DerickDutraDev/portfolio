const timeline = [
  {
    period: '2024 — Present',
    company: 'Freelance Developer',
    role: 'Fullstack Development',
    location: 'Brazil',
    description: 'Building web applications and providing development services for independent clients using React, TypeScript, Node.js, and Python.',
    color: 'rgb(99, 210, 255)',
    tech: ['react', 'typescript', 'nodedotjs', 'python'],
  },
  {
    period: '2023 — 2024',
    company: 'Freelance Developer',
    role: 'Fullstack Development',
    location: 'Brazil',
    description: 'Developed and maintained web applications, REST APIs, and database solutions for small businesses and startups.',
    color: 'rgb(155, 93, 229)',
    tech: ['nodedotjs', 'typescript', 'postgresql', 'docker'],
  },
]

const education = [
  {
    school: 'Univértix',
    degree: 'Computer Science — Bachelor\'s',
    period: '2024 — 2028 · Minas Gerais, Brazil',
    color: 'rgb(99, 210, 255)',
  },
]

function WorldMap() {
  return (
    <svg className="world-map" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M120 320c8-4 16-6 24-7 6-1 12 0 18 1l12 2c7 2 13 5 19 9 6 4 13 7 20 9 8 2 16 3 24 2 10-1 20-4 29-9l12-7c5-4 11-7 17-9 7-2 14-3 21-3 8 0 16 2 23 6 7 4 15 7 23 9 9 2 18 3 27 2 12-1 24-4 35-9l16-8c7-3 14-5 21-5 8 0 16 2 23 5 8 4 16 7 25 9 10 2 20 3 30 1 12-2 23-6 33-12l12-8c6-4 12-7 18-9 7-2 14-3 21-3 8 0 16 1 24 4 8 3 17 5 26 5 12 0 24-3 34-9l13-8" className="world-map-line" />
      <path d="M60 200c5-3 11-5 17-5 7 0 14 2 20 5l8 5c4 3 9 5 14 5 6 0 12-2 17-5l6-5c3-3 7-5 11-5 5 0 10 2 14 6l7 6c5 4 11 6 17 6 7 0 14-2 20-6l7-5c4-3 8-5 13-5 5 0 10 2 14 5l9 6c5 3 10 5 16 5 6 0 13-2 18-5l8-5c4-3 9-5 14-5 5 0 10 1 14 4l8 6c5 3 11 5 17 5 6 0 12-2 18-6l7-5c4-3 9-5 14-5 5 0 10 2 14 5l9 6c5 3 10 5 16 5 7 0 13-2 19-6l7-5" className="world-map-line" />
      <path d="M200 140c4-2 9-3 14-3 6 0 12 2 17 5l6 4c4 2 8 4 13 4 5 0 10-2 14-5l5-4c3-2 7-4 11-4 5 0 10 2 14 5l6 5c4 3 9 4 14 4 6 0 12-2 16-5l5-4c3-2 7-4 11-4 5 0 9 2 13 5l7 5" className="world-map-line" />
      <circle cx="380" cy="285" r="3" className="world-map-dot" style={{ fill: 'rgb(231, 111, 81)' }} />
      <text x="380" y="273" textAnchor="middle" className="world-map-label">Brazil</text>
    </svg>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-dark experience-section">
      <div className="experience-header">
        <p className="section-label">/experience</p>
        <h2 className="experience-title">Career Journey</h2>
      </div>

      <div className="experience-map-wrapper">
        <WorldMap />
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
