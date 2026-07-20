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

      <div className="career-map">
        <div className="career-map__inner">
          <img className="career-map__bg" alt="" aria-hidden="true" draggable="false" src="/assets/world-map.svg" />
          <svg viewBox="0 0 2000 857" className="career-map__overlay" role="img" aria-label="Career journey map showing work and education locations in Minas Gerais, Brazil">
            <path d="M 700 535 Q 730 550 761 572" fill="none" stroke="#e76f51" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <path d="M 761 572 Q 758 574 756 577" fill="none" stroke="#2a9d8f" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <path d="M 756 577 Q 748 556 740 565" fill="none" stroke="#e9c46a" strokeWidth="2" strokeLinecap="round" opacity="0.45" />

            <g>
              <circle className="career-map__pulse" cx="700" cy="535" r="12" fill="none" stroke="#e9c46a" strokeWidth="1.5" />
              <circle cx="700" cy="535" r="10" fill="none" stroke="#e9c46a" strokeWidth="1" opacity="0.3" />
              <circle className="career-map__pin" cx="700" cy="535" r="5" fill="#e9c46a" />
              <text x="700" y="520" textAnchor="middle" className="career-map__city-label">Brasília</text>
            </g>

            <g>
              <circle className="career-map__pulse" cx="761" cy="572" r="12" fill="none" stroke="#e76f51" strokeWidth="1.5" />
              <circle cx="761" cy="572" r="10" fill="none" stroke="#e76f51" strokeWidth="1" opacity="0.3" />
              <circle className="career-map__pin" cx="761" cy="572" r="5" fill="#e76f51" />
              <text x="777" y="576" textAnchor="start" className="career-map__city-label">Matipó</text>
            </g>

            <g>
              <circle className="career-map__pulse" cx="756" cy="577" r="12" fill="none" stroke="#2a9d8f" strokeWidth="1.5" />
              <circle cx="756" cy="577" r="10" fill="none" stroke="#2a9d8f" strokeWidth="1" opacity="0.3" />
              <circle className="career-map__pin" cx="756" cy="577" r="5" fill="#2a9d8f" />
              <text x="738" y="582" textAnchor="end" className="career-map__city-label">Raul Soares</text>
            </g>

            <g>
              <circle className="career-map__pulse" cx="740" cy="565" r="12" fill="none" stroke="#9b5de5" strokeWidth="1.5" />
              <circle cx="740" cy="565" r="10" fill="none" stroke="#9b5de5" strokeWidth="1" opacity="0.3" />
              <circle className="career-map__pin" cx="740" cy="565" r="5" fill="#9b5de5" />
              <text x="740" y="548" textAnchor="middle" className="career-map__city-label">Belo Horizonte</text>
            </g>
          </svg>
        </div>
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
