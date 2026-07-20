import { SITE } from '../config'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#" className="footer-logo">DD</a>
          <div className="footer-brand-text">
            <span className="footer-name">{SITE.name}</span>
            <span className="footer-title">{SITE.title}</span>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span className="footer-built">Built with passion</span>
        </div>
      </div>
    </footer>
  )
}
