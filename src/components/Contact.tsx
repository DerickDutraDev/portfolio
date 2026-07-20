import { useState } from 'react'
import { SITE, SOCIAL_LINKS } from '../config'
import { SocialIcon } from './SocialIcons'

export default function Contact() {
  const [revealed, setRevealed] = useState(false)

  return (
    <section id="contact" className="section-dark contact-section">
      <div className="contact-inner">
        <div className="contact-header">
          <span className="section-label">/contact</span>
        </div>

        <button
          type="button"
          className="reveal-email"
          onClick={() => setRevealed(!revealed)}
          aria-label="Reveal email address"
        >
          <span className="reveal-email__arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
          <span className="reveal-email__label">
            {revealed ? (
              <span className="reveal-email__address">{SITE.email}</span>
            ) : (
              'Reveal email address'
            )}
          </span>
        </button>

        <div className="contact-socials">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="contact-social-link"
              aria-label={link.label}
            >
              <SocialIcon name={link.label} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
