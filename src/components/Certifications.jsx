import { certifications, events } from '../data/content.js'
import { ArrowUpRight } from './Doodles.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Badge({ color }) {
  return (
    <svg className="cert__badge" width="52" height="52" viewBox="0 0 56 56" fill="none" stroke="#1f2328" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 34l-5 16 7-3 4 6 3-12M37 34l5 16-7-3-4 6-3-12" fill="#fff" />
      <path
        d="M28 4l4.2 3.1 5.2-.4 2 4.8 4.8 2-.4 5.2L47 23l-3.1 4.2.4 5.2-4.8 2-2 4.8-5.2-.4L28 42l-4.2-3.1-5.2.4-2-4.8-4.8-2 .4-5.2L9 23l3.1-4.2-.4-5.2 4.8-2 2-4.8 5.2.4z"
        fill={color}
      />
      <circle cx="28" cy="23" r="8" fill="#fff" />
    </svg>
  )
}

export default function Certifications() {
  return (
    <section className="section" id="certifications" aria-labelledby="certs-title">
      <SectionHeading id="certs-title" doodle="ribbon">
        Certifications
      </SectionHeading>

      <div className="frame">
        <ul className="certs">
          {certifications.map((c, i) => {
            const inner = (
              <>
                <Badge color={c.color} />
                <div>
                  <h3 className="cert__title">{c.title}</h3>
                  <p className="cert__issuer">
                    {c.issuer}
                    {c.date && <> · {c.date}</>}
                  </p>
                  <p className="cert__text">{c.text}</p>
                  {c.href && (
                    <span className="cert__view">
                      View certificate <ArrowUpRight />
                    </span>
                  )}
                </div>
              </>
            )
            return (
              <Reveal as="li" key={c.title} delay={i * 0.08}>
                {c.href ? (
                  <a
                    className="cert"
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="View certificate ↗"
                    aria-label={`${c.title} certificate (opens in a new tab)`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="cert">{inner}</div>
                )}
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="events">
          <h3 className="events__title">Events &amp; recognition</h3>
          <ul>
            {events.map((e) => (
              <li key={e.title} className="events__item">
                <span className="events__date">{e.date}</span>
                <span className="events__name">{e.title}</span>
                <span className="events__detail">{e.detail}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
