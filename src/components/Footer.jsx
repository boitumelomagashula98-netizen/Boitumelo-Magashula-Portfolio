import { footer, nav, site, socials } from '../data/content.js'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Doodles.jsx'

function Folder() {
  return (
    <svg className="footer__folder" viewBox="0 0 440 320" aria-hidden="true">
      <defs>
        <linearGradient id="folder-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dd3b89" />
          <stop offset="1" stopColor="#77204a" />
        </linearGradient>
      </defs>
      <path d="M14 46c0-12 6-18 18-18h104c8 0 13 3 17 9l11 15h244c12 0 18 6 18 18v214c0 12-6 18-18 18H32c-12 0-18-6-18-18z" fill="url(#folder-back)" />
    </svg>
  )
}

function FolderFront() {
  return (
    <svg className="footer__folder-front" viewBox="0 0 440 170" aria-hidden="true">
      <defs>
        <linearGradient id="folder-front-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8ec4" />
          <stop offset="1" stopColor="#f1cef4" />
        </linearGradient>
      </defs>
      <path d="M2 20c0-12 6-18 18-18h400c12 0 18 6 18 18l-10 130c-1 12-7 18-19 18H31c-12 0-18-6-19-18z" fill="url(#folder-front-g)" />
      <path d="M150 40h140" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function PaperClip() {
  return (
    <svg className="footer__clip" viewBox="0 0 40 96" aria-hidden="true">
      <path
        d="M27 30V73c0 9-5 15-12 15S3 82 3 73V20C3 11 8 5 15 5s12 6 12 15v50c0 5-3 8-7 8s-7-3-7-8V28"
        fill="none"
        stroke="#9aa3ad"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Footer() {
  const toTop = () => {
    const reduce = document.documentElement.dataset.motion === 'paused' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return (
    <footer className="footer">
      <div className="frame footer__inner">
        <a className="footer__art" href="#contact" data-cursor-label="Let's talk!" aria-label="Go to contact">
          <Folder />
          <div className="footer__paper">
            <div className="footer__card">
              <span className="footer__lettering">{footer.lettering}</span>
              <span className="footer__tagline">{footer.tagline}</span>
              <span className="footer__doodle" aria-hidden="true">
                ✦
              </span>
            </div>
            <PaperClip />
          </div>
          <FolderFront />
        </a>

        <div className="footer__links">
          <nav aria-label="Footer">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="footer__social">
            <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" data-cursor-label="GitHub ↗">
              <GitHubIcon />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" data-cursor-label="LinkedIn ↗">
              <LinkedInIcon />
            </a>
            <a href={socials.email} aria-label="Email Boitumelo" data-cursor-label="Send an email">
              <MailIcon />
            </a>
          </div>
        </div>

        <div className="footer__credit">
          <p>
            {footer.credit} · © {footer.year} {site.name}
          </p>
          <button type="button" className="footer__top" onClick={toTop} data-cursor-label="Back to top">
            <span aria-hidden="true">↑</span> Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
