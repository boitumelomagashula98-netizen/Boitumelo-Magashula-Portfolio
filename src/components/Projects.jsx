import { nextProject, projects } from '../data/content.js'
import { ArrowUpRight } from './Doodles.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function ProjectBody({ project }) {
  return (
    <>
      <div className="work__media">
        <img src={project.image} alt={project.alt} width="1600" height="1000" loading="lazy" decoding="async" />
      </div>
      <div className="work__caption">
        <h3 className="work__title">{project.title}</h3>
        <p className="work__meta">
          <span style={{ color: project.color }}>{project.category}</span> - {project.year}
        </p>
      </div>
      <div className="work__detail">
        <p>{project.summary}</p>
        <ul className="work__stack" aria-label="Tools">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <span className="work__cta">
          {project.href ? (
            <>
              View live site <ArrowUpRight />
            </>
          ) : (
            'Live link coming soon'
          )}
        </span>
      </div>
    </>
  )
}

export default function Projects() {
  const cellCount = projects.length + 1
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" doodle="folder" sub="Selected work from 2026">
        Projects
      </SectionHeading>

      <div className="frame">
        <ul className="work-grid">
          {projects.map((p, i) => (
            <li className="work-cell" key={p.id}>
              <Reveal delay={(i % 2) * 0.09} className="work">
                {p.href ? (
                  <a
                    className="work__link"
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Open live site ↗"
                    aria-label={`${p.title}: open the live site (opens in a new tab)`}
                  >
                    <ProjectBody project={p} />
                  </a>
                ) : (
                  <div className="work__link work__link--soon" data-cursor-label="Link coming soon">
                    <ProjectBody project={p} />
                  </div>
                )}
              </Reveal>
            </li>
          ))}
          {cellCount % 2 === 0 && (
            <li className="work-cell">
              <Reveal delay={0.09} className="work work--next">
                <a className="work__link work__next" href={nextProject.href} data-cursor-label="Say hello">
                  <span className="work__next-title">{nextProject.title}</span>
                  <span className="work__next-text">{nextProject.text}</span>
                  <span className="work__next-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </Reveal>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}
