import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // Beim Route-Wechsel: nach oben scrollen, außer wenn Hash gesetzt ist
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        // kurze Verzögerung, damit die Page erst rendert
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 0)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="app">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
