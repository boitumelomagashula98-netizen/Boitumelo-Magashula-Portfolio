import Doodle from './Doodles.jsx'
import Reveal from './Reveal.jsx'

export default function SectionHeading({ id, doodle, children, sub }) {
  return (
    <div className="frame section-heading">
      <Reveal className="section-heading__content">
        {doodle && <Doodle name={doodle} className="section-heading__doodle" />}
        <div>
          <h2 id={id}>{children}</h2>
          {sub && <p className="section-heading__sub">{sub}</p>}
        </div>
      </Reveal>
    </div>
  )
}
