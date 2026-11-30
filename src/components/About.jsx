import { about } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section className="section section--tint" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" doodle="smile">
        About
      </SectionHeading>

      <div className="frame">
        <div className="about">
          <Reveal className="about__photo-wrap">
            <figure className="about__photo" data-cursor-label="Hello from Pretoria!">
              <span className="about__tape" aria-hidden="true" />
              <img src={about.photo.src} alt={about.photo.alt} width="540" height="960" loading="lazy" decoding="async" />
            </figure>
          </Reveal>

          <div className="about__text">
            <Reveal>
              <p className="about__intro">{about.intro}</p>
              <p className="about__body">{about.body}</p>
            </Reveal>

            <Reveal delay={0.08} className="about__block">
              <h3 className="about__label">Soft skills</h3>
              <ul className="about__chips">
                {about.softSkills.map((s) => (
                  <li key={s} className="pill pill--plain">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.14} className="about__block">
              <h3 className="about__label">Languages</h3>
              <ul className="about__langs">
                {about.languages.map((l) => (
                  <li key={l.name}>
                    <span className="about__lang">{l.name}</span>
                    <span className="about__level">{l.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
