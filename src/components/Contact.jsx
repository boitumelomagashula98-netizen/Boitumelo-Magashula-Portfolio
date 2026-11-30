import { useEffect, useState } from 'react'
import { contact, site } from '../data/content.js'
import Doodle, { ArrowUpRight } from './Doodles.jsx'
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

export default function Contact() {
  const hasCv = useFileExists(site.cvPath)

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="frame contact__inner">
        <Reveal className="contact__head">
          <Doodle name="plane" size={72} className="contact__doodle" />
          <h2 id="contact-title" className="contact__title">
            {contact.heading}
          </h2>
          <p className="contact__blurb">{contact.blurb}</p>
        </Reveal>

        <ul className="contact__links">
          {contact.links.map((l, i) => (
            <Reveal as="li" key={l.href} delay={i * 0.05}>
              <a
                className="contact__link"
                href={l.href}
                data-cursor-label={l.cursor}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="contact__label">{l.label}</span>
                <span className="contact__value">{l.value}</span>
                <ArrowUpRight className="contact__arrow" />
                {l.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal className="contact__foot">
          <p className="contact__location">
            <span aria-hidden="true">📍</span> {site.location}
          </p>
          {hasCv && (
            <a className="button" href={site.cvPath} download data-cursor-label="Download PDF">
              Download CV
            </a>
          )}
        </Reveal>
      </div>
    </section>
  )
}
