import { experience } from '../data/content.js'
import Doodle from './Doodles.jsx'
import GlowCard from './GlowCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section className="section section--tint" id="experience" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" doodle="briefcase" sub="Where I've designed, built and led">
        Experience
      </SectionHeading>

      <div className="frame">
        <div className="card-grid card-grid--experience">
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 0.1} className="card-grid__cell">
              <GlowCard center={job.theme.center} edge={job.theme.edge}>
                <header className="person">
                  <div className="person__tile" style={{ background: job.theme.tile }}>
                    <Doodle name={job.icon} size={64} />
                  </div>
                  <div className="person__identity">
                    <h3>{job.role}</h3>
                    <p>
                      {job.org}
                      <br />
                      <span className="person__type">{job.type}</span>
                    </p>
                    <p className="person__period">{job.period}</p>
                  </div>
                </header>
                <ul className="glow-card__list">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
