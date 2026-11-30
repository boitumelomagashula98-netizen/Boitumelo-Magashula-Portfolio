import { education } from '../data/content.js'
import GlowCard from './GlowCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <SectionHeading id="education-title" doodle="cap">
        Education
      </SectionHeading>

      <div className="frame">
        <ol className="timeline">
          {education.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.1} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <GlowCard center={item.theme.center} edge={item.theme.edge} className="glow-card--compact">
                <p className="timeline__period">{item.period}</p>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__school">
                  {item.school} · <span>{item.note}</span>
                </p>
              </GlowCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
