import { useEffect, useState } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // /-Prefix: Anker funktionieren auch von Subpages aus
  const links = [
    { href: '/#ueber', label: 'Über uns' },
    { href: '/#galerie', label: 'Galerie' },
    { href: '/#oeffnungszeiten', label: 'Öffnungszeiten' },
    { href: '/#standort', label: 'Standort' },
    { href: '/#kontakt', label: 'Kontakt' },
  ]

  const close = () => setOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <a href="/" className="brand" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-dot" />
          </span>
          <span className="brand-name">Lockdownvinyl</span>
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close} className="nav-link">
              {l.label}
            </a>
          ))}
          <a href="/#kontakt" onClick={close} className="nav-cta">
            Shop bald entdecken
          </a>
        </nav>

        <button
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label="Menü öffnen"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
