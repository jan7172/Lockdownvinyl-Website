import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal.jsx'

/* ────────────────────────────────────────────────────────────
   Öffnungszeiten — zentral für Hours-Sektion
   day-Index: 0 = Sonntag, 1 = Montag, ..., 6 = Samstag
   ──────────────────────────────────────────────────────────── */
const DAY_NAMES = [
  'Sonntag', 'Montag', 'Dienstag', 'Mittwoch',
  'Donnerstag', 'Freitag', 'Samstag',
]

const SCHEDULE = {
  0: null,            // Sonntag — geschlossen
  1: null,            // Montag — geschlossen
  2: [12, 19],        // Dienstag
  3: [12, 19],        // Mittwoch
  4: [12, 19],        // Donnerstag
  5: [12, 19],        // Freitag
  6: [11, 15],        // Samstag
}

function fmtRange(range) {
  if (!range) return 'geschlossen'
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(range[0])}:00 – ${pad(range[1])}:00`
}

function getOpenStatus() {
  const now = new Date()
  const day = now.getDay()
  const time = now.getHours() + now.getMinutes() / 60
  const today = SCHEDULE[day]
  const isOpen = !!(today && time >= today[0] && time < today[1])
  return { isOpen, dayIndex: day, dayName: DAY_NAMES[day], range: today }
}

/* ────────────────────────────────────────────────────────────
   Hero — Vinyl-Disc + Tonarm + warmer Glow
   ──────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow reveal is-visible" style={{ transitionDelay: '0ms' }}>
            <span className="eyebrow-dot" />
            Castrop-Rauxel · seit 2024
          </p>

          <h1 className="hero-title reveal is-visible" style={{ transitionDelay: '120ms' }}>
            Vinyl,<br />
            <em>zeitlos</em>.
          </h1>

          <p className="hero-sub reveal is-visible" style={{ transitionDelay: '260ms' }}>
            Lockdownvinyl in Castrop-Rauxel steht für ausgewählte
            Schallplatten, entspannte Atmosphäre und die Leidenschaft
            für gute Musik — von zeitlosen Klassikern bis zu neuen
            Pressungen.
          </p>

          <div className="hero-actions reveal is-visible" style={{ transitionDelay: '400ms' }}>
            <a href="#kontakt" className="btn btn-primary">
              Shop bald entdecken
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#ueber" className="btn btn-ghost">Mehr erfahren</a>
          </div>

          <div className="hero-meta reveal is-visible" style={{ transitionDelay: '540ms' }}>
            <div>
              <span className="hero-meta-num">2.400+</span>
              <span className="hero-meta-label">Platten im Regal</span>
            </div>
            <div className="hero-meta-divider" />
            <div>
              <span className="hero-meta-num">Di – Sa</span>
              <span className="hero-meta-label">geöffnet</span>
            </div>
          </div>
        </div>

        {/* Vinyl-Visual mit Tonarm und Floor-Glow */}
        <div className="hero-visual" aria-hidden="true">
          <div className="vinyl-floor-glow" />

          <div className="vinyl">
            <div className="vinyl-disc">
              <div className="vinyl-grooves" />
              <div className="vinyl-label">
                <div className="vinyl-label-inner">
                  <span className="vinyl-label-top">Lockdown</span>
                  <span className="vinyl-label-bottom">Vinyl · 33⅓</span>
                </div>
                <div className="vinyl-spindle" />
              </div>
            </div>
          </div>

          <div className="tonearm">
            <div className="tonearm-pivot" />
            <div className="tonearm-rotator">
              <div className="tonearm-arm" />
              <div className="tonearm-head" />
            </div>
          </div>
        </div>
      </div>

      <a href="#ueber" className="scroll-cue" aria-label="Weiter scrollen">
        <span />
      </a>
    </section>
  )
}

/* ────────────────────────────────────────────────────────────
   Über uns
   ──────────────────────────────────────────────────────────── */
function About() {
  return (
    <section className="section about" id="ueber">
      <div className="container about-grid">
        <Reveal className="about-label">
          <span className="section-label">01 — Über uns</span>
        </Reveal>

        <div className="about-content">
          <Reveal>
            <h2 className="section-title">Vinylkultur aus Castrop-Rauxel.</h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="lead">
              Lockdownvinyl steht für Vinylkultur, ausgewählte Musik und
              eine entspannte Atmosphäre mitten in Castrop-Rauxel.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="body">
              Von zeitlosen Klassikern bis zu neuen Pressungen — hier
              finden Musikliebhaber sorgfältig ausgewählte Schallplatten
              und persönliches Ambiente statt Massenware.
            </p>
          </Reveal>

          <Reveal delay={320} className="about-pills">
            <span className="pill">Jazz</span>
            <span className="pill">Soul · Funk</span>
            <span className="pill">Krautrock</span>
            <span className="pill">Electronic</span>
            <span className="pill">Hip-Hop</span>
            <span className="pill">Re-Issues</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────────────────────────────────────────
   Galerie mit stilisierten Platzhaltern (keine Stockfotos)
   ──────────────────────────────────────────────────────────── */
function Gallery() {
  const items = [
    { label: 'Im Laden',        span: 'tall' },
    { label: 'Aus dem Regal',   span: 'wide' },
    { label: 'Plattenspieler' },
    { label: 'Stapelweise' },
    { label: 'Warm aufgelegt',  span: 'wide' },
    { label: 'Im Probehören' },
  ]

  return (
    <section className="section gallery" id="galerie">
      <div className="container">
        <Reveal>
          <span className="section-label">02 — Galerie</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-title">Eindrücke aus dem Laden.</h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="body gallery-intro">
            Bilder folgen in Kürze — der Laden wird gerade fotografiert.
          </p>
        </Reveal>

        <div className="gallery-grid">
          {items.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 90}
              className={`gallery-item ${item.span ? `is-${item.span}` : ''}`}
            >
              <div className="placeholder">
                <span className="placeholder-rings" aria-hidden="true" />
                <span className="placeholder-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="placeholder-meta">
                  <span className="placeholder-dot" />
                  <span>Bild folgt</span>
                </span>
                <span className="placeholder-label">{item.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────────────────────────────────────────
   Öffnungszeiten — Live-Status & heutiger Tag highlighted
   ──────────────────────────────────────────────────────────── */
function Hours() {
  const [status, setStatus] = useState(() => getOpenStatus())

  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => clearInterval(id)
  }, [])

  const order = [1, 2, 3, 4, 5, 6, 0]

  return (
    <section className="section hours" id="oeffnungszeiten">
      <div className="container hours-grid">
        <div className="hours-left">
          <Reveal>
            <span className="section-label">03 — Öffnungszeiten</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title">
              Komm vorbei,<br />mitten in Castrop-Rauxel.
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="body">
              Abweichende Öffnungszeiten an Feiertagen und zu besonderen
              Anlässen möglich.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120} className="hours-card">
          <ul className="hours-list">
            {order.map((idx) => {
              const range = SCHEDULE[idx]
              const isToday = idx === status.dayIndex
              return (
                <li
                  key={idx}
                  className={`${range ? '' : 'is-closed'} ${isToday ? 'is-today' : ''}`}
                >
                  <span className="hours-day">
                    {DAY_NAMES[idx]}
                    {isToday && <em className="today-tag">heute</em>}
                  </span>
                  <span className="dots" aria-hidden="true" />
                  <span>{fmtRange(range)}</span>
                </li>
              )
            })}
          </ul>

          <div className={`hours-note ${status.isOpen ? 'is-open' : 'is-shut'}`}>
            <span className="status-dot" />
            {status.isOpen
              ? <>Jetzt geöffnet · bis {String(status.range[1]).padStart(2, '0')}:00 Uhr</>
              : <>Aktuell geschlossen</>
            }
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ────────────────────────────────────────────────────────────
   Standort
   ──────────────────────────────────────────────────────────── */
function Location() {
  return (
    <section className="section location" id="standort">
      <div className="container location-grid">
        <div>
          <Reveal>
            <span className="section-label">04 — Standort</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title">
              Mitten in<br />Castrop-Rauxel.
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <address className="location-address">
              Lockdownvinyl<br />
              Münsterstraße 3<br />
              44575 Castrop-Rauxel
            </address>
          </Reveal>
          <Reveal delay={260}>
            <a
              className="btn btn-ghost"
              href="https://www.google.com/maps/search/?api=1&query=Lockdownvinyl+Münsterstraße+3+Castrop-Rauxel"
              target="_blank"
              rel="noreferrer"
            >
              In Karten öffnen
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="map-frame">
          <div className="map-stylised" aria-hidden="true">
            <div className="map-grid" />
            <div className="map-road map-road-1" />
            <div className="map-road map-road-2" />
            <div className="map-road map-road-3" />
            <div className="map-block map-block-1" />
            <div className="map-block map-block-2" />
            <div className="map-block map-block-3" />
            <div className="map-block map-block-4" />
            <div className="map-pin">
              <span className="map-pin-ring" />
              <span className="map-pin-dot" />
            </div>
            <div className="map-label">Münsterstraße 3</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ────────────────────────────────────────────────────────────
   Kontakt
   ──────────────────────────────────────────────────────────── */
function Contact() {
  return (
    <section className="section contact" id="kontakt">
      <div className="container">
        <Reveal>
          <span className="section-label">05 — Kontakt</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-title contact-title">
            Schreib uns.<br />
            <em>Komm vorbei und entdecke neue Lieblingsplatten.</em>
          </h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={160} className="contact-card">
            <span className="contact-card-label">Telefon</span>
            <a className="contact-card-value" href="tel:+49172123456">
              0172 123456
            </a>
          </Reveal>
          <Reveal delay={240} className="contact-card">
            <span className="contact-card-label">E-Mail</span>
            <a className="contact-card-value" href="mailto:test@lockdownvinyl.de">
              test@lockdownvinyl.de
            </a>
          </Reveal>
          <Reveal delay={320} className="contact-card">
            <span className="contact-card-label">Adresse</span>
            <span className="contact-card-value contact-card-value--static">
              Münsterstraße 3<br />Castrop-Rauxel
            </span>
          </Reveal>
        </div>

        <Reveal delay={420} className="contact-banner">
          <div>
            <h3>Der Shop kommt bald.</h3>
            <p>
              Wir arbeiten an einem Online-Regal mit kuratierten
              Empfehlungen aus unserem Bestand. Bis dahin: vorbei kommen,
              hören, finden.
            </p>
          </div>
          <span className="eyebrow" style={{ margin: 0 }}>
            <span className="eyebrow-dot" />
            In Arbeit
          </span>
        </Reveal>
      </div>
    </section>
  )
}

/* ────────────────────────────────────────────────────────────
   Home-Page
   ──────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Gallery />
      <Hours />
      <Location />
      <Contact />
    </>
  )
}
