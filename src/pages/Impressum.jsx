import Reveal from '../components/Reveal.jsx'

export default function Impressum() {
  return (
    <>
      <section className="legal-hero">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <div className="container">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Rechtliches
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="legal-title">
              Impres<em>sum</em>.
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="legal-sub">
              Angaben gemäß § 5 TMG. Alle pflichtgemäßen Informationen
              zur Anbieterkennzeichnung dieser Website.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <p className="legal-meta">Stand: Mai 2026</p>
          </Reveal>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">

          {/* 01 — Anbieter */}
          <Reveal className="legal-article">
            <span className="article-label">01 — Anbieter</span>
            <h2>Verantwortlich für den Inhalt.</h2>
            <p>
              Anbieter dieser Website im Sinne des § 5 TMG ist:
            </p>
            <div className="info-card">
              <div className="info-card-label">Lockdownvinyl</div>
              <p>Inhaber: Oliver Turrek</p>
              <p>Münsterstraße 3</p>
              <p>44575 Castrop-Rauxel</p>
              <p className="info-card-muted">
                Telefon: <a href="tel:+49172123456">0172 123456</a><br />
                E-Mail: <a href="mailto:test@lockdownvinyl.de">test@lockdownvinyl.de</a>
              </p>
            </div>
          </Reveal>

          {/* 02 — Rechtsform */}
          <Reveal className="legal-article">
            <span className="article-label">02 — Rechtsform</span>
            <h2>Unternehmensform.</h2>
            <p>
              <strong>Aktuell in Klärung — wird zeitnah ergänzt.</strong>
            </p>
            <p>
              {/* TODO: Rechtsform einsetzen — z. B. "Einzelunternehmen", "Gesellschaft bürgerlichen Rechts (GbR)", "Unternehmergesellschaft (UG) haftungsbeschränkt", "GmbH" */}
            </p>
          </Reveal>

          {/* 03 — Umsatzsteuer-ID */}
          <Reveal className="legal-article">
            <span className="article-label">03 — Umsatzsteuer</span>
            <h2>Umsatzsteuer-Identifikationsnummer.</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27a
              Umsatzsteuergesetz:
            </p>
            <div className="info-card">
              <div className="info-card-label">USt-ID</div>
              <p><strong>folgt bald.</strong></p>
            </div>
          </Reveal>

          {/* 04 — Handelsregister */}
          <Reveal className="legal-article">
            <span className="article-label">04 — Handelsregister</span>
            <h2>Eintragung im Handelsregister.</h2>
            <p>
              <strong>Aktuell in Klärung — wird zeitnah ergänzt.</strong>
            </p>
            <p>
              {/* TODO: Falls eingetragen — HRB-Nummer + Registergericht angeben (z. B. „HRB 12345, Amtsgericht Dortmund"). Bei Einzelunternehmen meist nicht zutreffend; in dem Fall kann dieser Abschnitt entfernt werden. */}
            </p>
          </Reveal>

          {/* 05 — Inhaltlich verantwortlich */}
          <Reveal className="legal-article">
            <span className="article-label">05 — Inhaltlich Verantwortlicher</span>
            <h2>Verantwortlich nach § 18 Abs. 2 MStV.</h2>
            <p>
              Inhaltlich verantwortlich für diese Website ist:
            </p>
            <div className="info-card">
              <div className="info-card-label">Verantwortliche Person</div>
              <p>Oliver Turrek</p>
              <p>Münsterstraße 3</p>
              <p>44575 Castrop-Rauxel</p>
            </div>
          </Reveal>

          {/* 06 — EU-Streitschlichtung */}
          <Reveal className="legal-article">
            <span className="article-label">06 — Streitschlichtung</span>
            <h2>EU-Streitschlichtung.</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{' '}
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noreferrer">
                ec.europa.eu/consumers/odr
              </a>.
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
            <p>
              Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </Reveal>

          {/* 07 — Haftung für Inhalte */}
          <Reveal className="legal-article">
            <span className="article-label">07 — Haftung für Inhalte</span>
            <h2>Inhalte dieser Website.</h2>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt
              erstellt. Für die Richtigkeit, Vollständigkeit und
              Aktualität der Inhalte können wir jedoch keine Gewähr
              übernehmen.
            </p>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für
              eigene Inhalte auf diesen Seiten nach den allgemeinen
              Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir
              als Diensteanbieter jedoch nicht verpflichtet,
              übermittelte oder gespeicherte fremde Informationen zu
              überwachen oder nach Umständen zu forschen, die auf eine
              rechtswidrige Tätigkeit hinweisen.
            </p>
            <p>
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung
              von Informationen nach den allgemeinen Gesetzen bleiben
              hiervon unberührt. Eine diesbezügliche Haftung ist jedoch
              erst ab dem Zeitpunkt der Kenntnis einer konkreten
              Rechtsverletzung möglich. Bei Bekanntwerden entsprechender
              Rechtsverletzungen werden wir diese Inhalte umgehend
              entfernen.
            </p>
          </Reveal>

          {/* 08 — Haftung für Links */}
          <Reveal className="legal-article">
            <span className="article-label">08 — Haftung für Links</span>
            <h2>Externe Verweise.</h2>
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter,
              auf deren Inhalte wir keinen Einfluss haben. Deshalb
              können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist
              stets der jeweilige Anbieter oder Betreiber der Seiten
              verantwortlich.
            </p>
            <p>
              Die verlinkten Seiten wurden zum Zeitpunkt der
              Verlinkung auf mögliche Rechtsverstöße überprüft.
              Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung
              nicht erkennbar. Eine permanente inhaltliche Kontrolle
              der verlinkten Seiten ist jedoch ohne konkrete
              Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei
              Bekanntwerden von Rechtsverletzungen werden wir derartige
              Links umgehend entfernen.
            </p>
          </Reveal>

          {/* 09 — Urheberrecht */}
          <Reveal className="legal-article">
            <span className="article-label">09 — Urheberrecht</span>
            <h2>Bilder, Texte, Marken.</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und
              Werke auf diesen Seiten unterliegen dem deutschen
              Urheberrecht. Die Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der
              Grenzen des Urheberrechtes bedürfen der schriftlichen
              Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
            <p>
              Downloads und Kopien dieser Seite sind nur für den
              privaten, nicht kommerziellen Gebrauch gestattet. Soweit
              die Inhalte auf dieser Seite nicht vom Betreiber erstellt
              wurden, werden die Urheberrechte Dritter beachtet.
              Insbesondere werden Inhalte Dritter als solche
              gekennzeichnet. Sollten Sie trotzdem auf eine
              Urheberrechtsverletzung aufmerksam werden, bitten wir um
              einen entsprechenden Hinweis. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Inhalte umgehend
              entfernen.
            </p>
          </Reveal>

          <div className="disclaimer">
            <strong>Hinweis:</strong> Einzelne Angaben (Rechtsform,
            USt-ID, ggf. Handelsregister) sind aktuell noch in Klärung
            und werden nachgereicht, sobald die Daten verbindlich
            vorliegen. Dieses Impressum wurde mit Sorgfalt erstellt,
            stellt jedoch keine Rechtsberatung dar.
          </div>

        </div>
      </section>
    </>
  )
}
