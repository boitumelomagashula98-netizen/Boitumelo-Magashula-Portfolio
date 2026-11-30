import { useEffect, useState } from 'react'
import { contact, site } from '../data/content.js'
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from './Doodles.jsx'
import Reveal from './Reveal.jsx'

/** Shows the CV button only if the PDF is actually in /public (avoids a broken link). */
function useFileExists(path) {
  const [exists, setExists] = useState(false)
  useEffect(() => {
    if (!path) return
    let alive = true
    fetch(path, { method: 'HEAD' })
      .then((r) => alive && setExists(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [path])
  return exists
}

const PhoneIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z" />
  </svg>
)

const icons = { Email: MailIcon, Phone: PhoneIcon, GitHub: GitHubIcon, LinkedIn: LinkedInIcon }

export default function Contact() {
  const hasCv = useFileExists(site.cvPath)
  const email = contact.links.find((l) => l.label === 'Email')

  return (
    <section className="section section--tint contact" id="contact" aria-labelledby="contact-title">
      <div className="frame contact__inner">
        <Reveal className="contact__intro">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" /> Open to opportunities
          </p>
          <h2 id="contact-title" className="contact__title">
            Let's work <em>together</em>
          </h2>
          <p className="contact__blurb">{contact.blurb}</p>
          <div className="contact__actions">
            <a className="button" href={email.href} data-cursor-label="Send an email">
              <MailIcon width="18" height="18" /> Email me
            </a>
            {hasCv && (
              <a className="button button--ghost" href={site.cvPath} download data-cursor-label="Download PDF">
                Download CV
              </a>
            )}
          </div>
          <p className="contact__location">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {site.location}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="contact__card">
          <ul className="contact__links">
            {contact.links.map((l) => {
              const Icon = icons[l.label] ?? ArrowUpRight
              return (
                <li key={l.href}>
                  <a
                    className="contact__link"
                    href={l.href}
                    data-cursor-label={l.cursor}
                    {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="contact__icon">
                      <Icon width="20" height="20" />
                    </span>
                    <span className="contact__text">
                      <span className="contact__label">{l.label}</span>
                      <span className="contact__value">{l.value}</span>
                    </span>
                    <ArrowUpRight className="contact__arrow" />
                    {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
