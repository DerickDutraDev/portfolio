import { useState, useEffect } from 'react'
import { SOCIAL } from '../config'

const navLinks = [
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#" data-cursor="link" className="nav-logo">DD</a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} data-cursor="link" className="nav-link">
              {link.label}
            </a>
          ))}
          <a
            href={SOCIAL.github.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="nav-resume-btn"
          >
            Resume
          </a>
        </div>

        <button
          className="hamburger"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={isMobileMenuOpen ? 'open' : ''} />
          <span className={isMobileMenuOpen ? 'open' : ''} />
          <span className={isMobileMenuOpen ? 'open' : ''} />
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={SOCIAL.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
            style={{ width: 'fit-content' }}
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  )
}
