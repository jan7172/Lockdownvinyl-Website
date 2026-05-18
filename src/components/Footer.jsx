import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-dot" />
          </span>
          <span>Lockdownvinyl</span>
        </div>

        <nav className="footer-nav">
          <a href="/#ueber">Über uns</a>
          <a href="/#galerie">Galerie</a>
          <a href="/#oeffnungszeiten">Öffnungszeiten</a>
          <a href="/#standort">Standort</a>
          <a href="/#kontakt">Kontakt</a>
        </nav>

        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Lockdownvinyl · Castrop-Rauxel</span>
          <span className="footer-dot" />
          <Link to="/impressum">Impressum</Link>
          <Link to="/privacy">Datenschutz</Link>
        </div>
      </div>
    </footer>
  )
}
