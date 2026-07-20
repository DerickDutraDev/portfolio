import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useScrambleText } from '../hooks/useScrambleText'
import { SOCIAL_LINKS } from '../config'
import { SocialIcon } from './SocialIcons'
import BackgroundGrid from './BackgroundGrid'

const ROLES = ['FULL STACK ENGINEER', 'DEVELOPER', 'AI ENGINEER']

function ScrambleFlap() {
  const { display } = useScrambleText(ROLES, 3000, 35)

  return (
    <div className="split-flap">
      {display.split('').map((char, i) => (
        <div key={`${i}-${char}`} className="split-flap-char">
          <span className="split-flap-char-text">
            {char === ' ' ? '\u00A0' : char}
          </span>
          <div className="split-flap-char-line" />
        </div>
      ))}
    </div>
  )
}

export default function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!portraitRef.current) return
    gsap.to(portraitRef.current, {
      y: -8,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: 'sine.inOut',
    })
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!portraitRef.current) return
      const cx = window.innerWidth / 2
      const mx = (e.clientX - cx) / cx

      gsap.to(portraitRef.current, {
        x: mx * 15,
        duration: 0.8,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="hero" className="hero">
      <BackgroundGrid className="hero-canvas" />

      <div className="hero-content">
        <div className="hero-grid">
          <div className="hero-text">
            <h1 className="hero-name">
              Derick<br />Dutra
            </h1>

            <div className="hero-divider" />

            <div style={{ marginBottom: '1rem' }}>
              <ScrambleFlap />
            </div>

            <p className="hero-subtitle">
              I build technology that works for you.
            </p>

            <div className="hero-socials">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="hero-social-link"
                  aria-label={link.label}
                >
                  <SocialIcon name={link.label} />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-portrait" ref={portraitRef}>
            <div className="hero-portrait-frame">
              <div className="hero-portrait-inner">
                <div className="hero-avatar">
                  <span className="hero-avatar-text">DD</span>
                </div>
                <p className="hero-portrait-label">Fullstack</p>
                <p className="hero-portrait-label">Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
