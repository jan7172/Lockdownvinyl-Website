# Lockdownvinyl

Onepage-Website für den Schallplattenladen Lockdownvinyl in Castrop-Rauxel.
React + Vite + React Router, reines CSS, kein Tailwind.

## Setup

```bash
npm install
npm run dev
```

Öffnet `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Struktur

```
.
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx               # Entry + BrowserRouter
    ├── App.jsx                # Routes-Definition
    ├── App.css                # Gesamtes Styling
    ├── components/
    │   ├── Layout.jsx         # Header + <Outlet /> + Footer
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   └── Reveal.jsx         # Geteilter Scroll-Reveal-Hook
    └── pages/
        ├── Home.jsx           # Hauptseite (Hero, About, Galerie, ...)
        ├── Privacy.jsx        # /privacy
        └── Impressum.jsx      # /impressum
```

## Routes

- `/` — Hauptseite
- `/privacy` — Datenschutzerklärung
- `/impressum` — Impressum

## Hosting-Hinweis (SPA-Fallback)

Für `npm run dev` läuft das Routing out of the box. Für die
Production-Build (`dist/`) muss der Host alle unbekannten Pfade
auf `/index.html` umleiten — sonst gibt's bei direktem Aufruf
von z. B. `https://domain.de/privacy` einen 404.

### Cloudflare Pages
Automatisch — keine Konfiguration nötig.

### Netlify
Eine Datei `public/_redirects` mit dem Inhalt:
```
/*    /index.html   200
```

### Vercel
Funktioniert automatisch.

### Nginx
```
location / {
  try_files $uri $uri/ /index.html;
}
```

## TODO im Impressum

Im Impressum stehen aktuell Platzhalter für:
- Rechtsform (Sektion 02)
- USt-ID (Sektion 03) — Status: „folgt bald"
- Handelsregister (Sektion 04)

Diese werden nachgereicht, sobald die Daten verbindlich vorliegen.
