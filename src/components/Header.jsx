import { useEffect, useState } from 'react'
import { nav, site } from '../data/content.js'
import MotionToggle from './MotionToggle.jsx'

function Monogram() {
  return (
    <svg width="40" height="40" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="5" y="5" width="54" height="54" rx="16" fill="#e7ff7d" stroke="#1f2328" strokeWidth="3" />
      <text x="32" y="44" textAnchor="middle" fontFamily="'Averia Serif Libre', Georgia, serif" fontSize="34" fontStyle="italic" fill="#1f2328">
        b
      </text>
      <circle cx="47" cy="17" r="5" fill="#ff5151" />
    </svg>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', close)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="site-header">
      <div className="frame site-header__inner">
        <a className="site-header__home" href="#top" aria-label={`${site.name}, back to top`} data-cursor-label="Back to top">
          <Monogram />
        </a>
        <span className="site-header__name">{site.name}</span>

        <nav className="site-header__nav" id="site-nav" aria-label="Main" data-open={open}>
          {nav.map((item) => (
            <a key={item.href} className="site-header__link" href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__motion">
          <MotionToggle />
        </div>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
    </header>
  )
}
