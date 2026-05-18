import Reveal from '../components/Reveal.jsx'

export default function Privacy() {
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
              Daten<em>schutz</em>.
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="legal-sub">
              Klar, ehrlich, kurz: Wir sammeln keine personenbezogenen
              Daten, tracken nicht und setzen keine Cookies. Diese
              Seite soll informieren — nicht beobachten.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <p className="legal-meta">Stand: Mai 2026</p>
          </Reveal>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">

          {/* 01 — Verantwortlicher */}
          <Reveal className="legal-article">
            <span className="article-label">01 — Verantwortlicher</span>
            <h2>Wer für diese Website verantwortlich ist.</h2>
            <p>
              Verantwortlicher im Sinne der Datenschutz-Grundverordnung
              (DSGVO) und anderer nationaler Datenschutzgesetze der
              Mitgliedstaaten ist:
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

          {/* 02 — Datenerhebung beim Besuch */}
          <Reveal className="legal-article">
            <span className="article-label">02 — Datenerhebung beim Besuch</span>
            <h2>Was beim Aufruf dieser Seite passiert.</h2>
            <p>
              Diese Website ist eine reine Informationsseite. Sie
              enthält <strong>keine Formulare, keine
              Anmeldemöglichkeit, keine Kommentarfunktion, keinen
              Newsletter</strong> und keinen Online-Shop. Wir erheben
              dadurch <strong>aktiv keine personenbezogenen Daten</strong>.
            </p>
            <p>Konkret bedeutet das:</p>
            <ul>
              <li>Keine Cookies werden gesetzt.</li>
              <li>Kein Tracking durch Google Analytics, Meta-Pixel oder vergleichbare Dienste.</li>
              <li>Keine Werbenetzwerke und keine Re-Targeting-Pixel.</li>
              <li>Keine Profilbildung und keine Auswertung Ihres Surfverhaltens.</li>
              <li>Keine Weitergabe personenbezogener Daten an Dritte zu Werbezwecken.</li>
            </ul>
          </Reveal>

          {/* 03 — Server-Logs */}
          <Reveal className="legal-article">
            <span className="article-label">03 — Server-Logs</span>
            <h2>Technische Daten beim Hosting.</h2>
            <p>
              Beim Aufruf jeder Website werden vom Hosting-Anbieter
              technische Daten verarbeitet, die Ihr Browser automatisch
              übermittelt. Das ist notwendig, damit die Seite überhaupt
              ausgeliefert werden kann.
            </p>
            <p>Dazu gehören:</p>
            <ul>
              <li>IP-Adresse (in der Regel anonymisiert oder gekürzt)</li>
              <li>Datum und Uhrzeit des Aufrufs</li>
              <li>Verwendeter Browser und Betriebssystem</li>
              <li>Referrer (zuvor besuchte Seite)</li>
              <li>Übertragene Datenmenge und HTTP-Statuscode</li>
            </ul>
            <p>
              Diese Daten werden ausschließlich zur Sicherstellung
              eines stabilen Betriebs und zur Abwehr von Angriffen
              verarbeitet. Sie werden nicht mit anderen Datenquellen
              zusammengeführt und nach kurzer Zeit automatisch gelöscht.
            </p>
            <p>
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f
              DSGVO — berechtigtes Interesse an einem sicheren und
              funktionsfähigen Betrieb der Website.
            </p>
          </Reveal>

          {/* 04 — Schriftarten / Google Fonts */}
          <Reveal className="legal-article">
            <span className="article-label">04 — Schriftarten</span>
            <h2>Google Fonts.</h2>
            <p>
              Für die einheitliche Darstellung verwendet diese Seite
              die Schriftarten <strong>Fraunces</strong> und{' '}
              <strong>Manrope</strong>, die von Google Fonts geladen
              werden. Beim Aufruf der Seite stellt Ihr Browser eine
              Verbindung zu Servern von Google (Google Ireland Limited,
              Gordon House, Barrow Street, Dublin 4, Irland) her, um
              die Schriftarten zu beziehen.
            </p>
            <p>
              Dabei kann Google grundsätzlich Ihre IP-Adresse erfahren.
              Auf den Umfang dieser Datenverarbeitung durch Google
              haben wir keinen Einfluss. Weitere Informationen finden
              Sie in der{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                Datenschutzerklärung von Google
              </a>.
            </p>
            <p>
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f
              DSGVO — berechtigtes Interesse an einer einheitlichen,
              performanten Darstellung der Website.
            </p>
          </Reveal>

          {/* 05 — Kontaktaufnahme */}
          <Reveal className="legal-article">
            <span className="article-label">05 — Kontaktaufnahme</span>
            <h2>Wenn Sie uns schreiben oder anrufen.</h2>
            <p>
              Wenn Sie uns per <strong>E-Mail</strong> oder{' '}
              <strong>Telefon</strong> kontaktieren, werden die von
              Ihnen mitgeteilten Daten (z. B. Name, Telefonnummer,
              E-Mail-Adresse, Inhalt Ihrer Anfrage) ausschließlich zur
              Bearbeitung Ihres Anliegens gespeichert und verarbeitet.
            </p>
            <p>
              Eine Weitergabe an Dritte erfolgt nicht. Die Daten werden
              gelöscht, sobald sie zur Bearbeitung Ihres Anliegens
              nicht mehr erforderlich sind und keine gesetzlichen
              Aufbewahrungspflichten entgegenstehen.
            </p>
            <p>
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b
              DSGVO (Vertragsanbahnung) bzw. lit. f DSGVO (berechtigtes
              Interesse an der Beantwortung Ihrer Anfrage).
            </p>
          </Reveal>

          {/* 06 — Externe Links */}
          <Reveal className="legal-article">
            <span className="article-label">06 — Externe Links</span>
            <h2>Was passiert beim Klick auf einen externen Link.</h2>
            <p>
              Diese Website enthält einen Link zu{' '}
              <strong>Google Maps</strong>, damit Sie unseren Standort
              schnell finden können. Es handelt sich dabei um einen
              einfachen Verweis — Google Maps wird{' '}
              <strong>nicht direkt</strong> auf dieser Seite eingebettet.
            </p>
            <p>
              Erst wenn Sie den Link aktiv anklicken, werden Sie zu
              Google weitergeleitet und Daten an Google übertragen. Für
              die Datenverarbeitung auf den Zielseiten ist der jeweilige
              Anbieter verantwortlich.
            </p>
          </Reveal>

          {/* 07 — Ihre Rechte */}
          <Reveal className="legal-article">
            <span className="article-label">07 — Ihre Rechte</span>
            <h2>Welche Rechte Sie nach der DSGVO haben.</h2>
            <p>
              Auch wenn wir nur wenige Daten verarbeiten, stehen Ihnen
              die folgenden Rechte zu:
            </p>
            <ul>
              <li><strong>Auskunft</strong> (Art. 15 DSGVO) — über die zu Ihrer Person gespeicherten Daten.</li>
              <li><strong>Berichtigung</strong> (Art. 16 DSGVO) — bei unrichtigen oder unvollständigen Daten.</li>
              <li><strong>Löschung</strong> (Art. 17 DSGVO) — sofern keine gesetzliche Aufbewahrungspflicht entgegensteht.</li>
              <li><strong>Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO).</li>
              <li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO).</li>
              <li><strong>Widerspruch</strong> gegen die Verarbeitung (Art. 21 DSGVO).</li>
              <li><strong>Widerruf erteilter Einwilligungen</strong> jederzeit mit Wirkung für die Zukunft.</li>
            </ul>
            <p>
              Eine formlose Mitteilung per E-Mail an{' '}
              <a href="mailto:hallo@lockdownvinyl.de">hallo@lockdownvinyl.de</a>
              {' '}genügt.
            </p>
          </Reveal>

          {/* 08 — Beschwerderecht */}
          <Reveal className="legal-article">
            <span className="article-label">08 — Beschwerderecht</span>
            <h2>Beschwerde bei einer Aufsichtsbehörde.</h2>
            <p>
              Sie haben das Recht, sich bei einer
              Datenschutz-Aufsichtsbehörde zu beschweren, wenn Sie der
              Ansicht sind, dass die Verarbeitung Ihrer Daten gegen die
              DSGVO verstößt. Zuständige Aufsichtsbehörde für uns ist:
            </p>
            <div className="info-card">
              <div className="info-card-label">Landesbeauftragte für Datenschutz NRW</div>
              <p>Kavalleriestraße 2 – 4</p>
              <p>40213 Düsseldorf</p>
              <p className="info-card-muted">
                <a href="https://www.ldi.nrw.de" target="_blank" rel="noreferrer">www.ldi.nrw.de</a>
              </p>
            </div>
          </Reveal>

          {/* 09 — Änderungen */}
          <Reveal className="legal-article">
            <span className="article-label">09 — Änderungen</span>
            <h2>Anpassung dieser Erklärung.</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung
              anzupassen, etwa wenn sich gesetzliche Vorgaben oder
              technische Gegebenheiten der Website ändern. Die jeweils
              aktuelle Version ist immer auf dieser Seite verfügbar.
            </p>
          </Reveal>

          <div className="disclaimer">
            <strong>Hinweis:</strong> Diese Datenschutzerklärung wurde
            mit Sorgfalt erstellt und beschreibt die tatsächliche
            Datenverarbeitung auf dieser Website. Sie stellt keine
            Rechtsberatung dar. Für eine rechtssichere Prüfung empfehlen
            wir die Konsultation eines Fachanwalts für IT-Recht.
          </div>

        </div>
      </section>
    </>
  )
}
