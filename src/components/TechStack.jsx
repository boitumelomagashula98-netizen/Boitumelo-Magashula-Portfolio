import { techStack } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function TechStack() {
  return (
    <section className="section section--tint" id="stack" aria-labelledby="stack-title">
      <SectionHeading id="stack-title" doodle="brackets">
        Tech stack
      </SectionHeading>

      <div className="frame">
        <dl className="stack">
          {techStack.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06} className="stack__row">
              <dt className="stack__group">{g.group}</dt>
              <dd className="stack__items">
                <ul>
                  {g.items.map((item, j) => (
                    <li key={item} className="pill" style={{ '--tint': g.tint, '--tilt': `${(j % 3) - 1}deg` }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
