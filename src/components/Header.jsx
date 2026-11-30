import { useEffect, useState } from 'react'
import { nav, site } from '../data/content.js'
import Logo from './Logo.jsx'

/** Tracks which section is in view so its nav link can be highlighted. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = nav.map((n) => n.href.slice(1))

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
    <header className="site-header" data-scrolled={scrolled}>
      <div className="frame site-header__inner">
        <a className="site-header__home" href="#top" aria-label={`${site.name}, back to top`} data-cursor-label="Back to top">
          <Logo className="logo site-header__logo" />
          <span className="site-header__name">{site.name}</span>
        </a>

        <nav className="site-header__nav" id="site-nav" aria-label="Main" data-open={open}>
          {nav.map((item) => (
            <a
              key={item.href}
              className="site-header__link"
              href={item.href}
              aria-current={active === item.href.slice(1) ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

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
