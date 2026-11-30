import { useState } from 'react'
import { hero } from '../data/content.js'
import { isMotionOff } from '../lib/motion.js'
import MotionToggle from './MotionToggle.jsx'

/** Hand-drawn double underline, drawn on with a stroke animation. */
function Underline() {
  return (
    <svg className="underline" viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true">
      <path className="underline__a" pathLength="1" d="M4 12.5c38-4.6 92-7.4 150-6.6 66 .9 128 3 165 2.2 30-.6 54-2.4 76-3.6" />
      <path className="underline__b" pathLength="1" d="M26 22.8c52-3.4 117-5.1 182-4.3 58 .6 112 1.8 166-.9" />
    </svg>
  )
}

function Sparkle({ className, color }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5l2.3 7.2 7.2 2.3-7.2 2.3-2.3 7.2-2.3-7.2-7.2-2.3 7.2-2.3z" fill={color} />
    </svg>
  )
}

// Final positions of the three cards inside the 760×600 stage.
const CARD_LAYOUT = [
  { x: 120, y: 150, rot: -9, fromX: 70, fromRot: 6, delay: 1.05, float: 0 },
  { x: 275, y: 92, rot: 2.5, fromX: 0, fromRot: -4, delay: 1.2, float: 1.4 },
  { x: 430, y: 160, rot: 8.5, fromX: -70, fromRot: -6, delay: 1.35, float: 0.7 },
]

export default function Hero() {
  // If motion is already off on load, skip the intro and show the finished scene.
  const [skipIntro] = useState(() => isMotionOff())

  return (
    <section className={`hero${skipIntro ? ' hero--static' : ''}`} id="top" aria-labelledby="hero-title">
      <div className="frame hero__frame">
        <h1 className="headline" id="hero-title">
          <span className="headline__line headline__line--greeting">{hero.greeting}</span>
          <span className="headline__line">
            a <span className="chip chip--lime">{hero.roles[0]}</span> &amp;{' '}
            <span className="chip chip--sky">{hero.roles[1]}</span>
          </span>
          <span className="headline__line">
            {hero.lead}{' '}
            <span className="underlined">
              {hero.highlight}
              <Underline />
            </span>{' '}
            {hero.tail}
          </span>
        </h1>

        <div className="stage-wrap">
          <div className="stage">
            <div className="box-shadow" aria-hidden="true" />
            <div className="box box--back" aria-hidden="true">
              <div className="box__inside" />
              <div className="box__flap box__flap--back" />
            </div>

            <ul className="cards" aria-label="Photos of Boitumelo">
              {hero.cards.map((card, i) => {
                const l = CARD_LAYOUT[i]
                return (
                  <li
                    key={card.src}
                    className="card"
                    data-cursor-label={card.caption}
                    style={{
                      left: `${l.x}px`,
                      top: `${l.y}px`,
                      '--rot': `${l.rot}deg`,
                      '--from-x': `${l.fromX}px`,
                      '--from-rot': `${l.fromRot}deg`,
                      '--delay': `${l.delay}s`,
                      '--float-delay': `${l.float}s`,
                    }}
                  >
                    <figure className="card__float">
                      <div className="card__media">
                        <img
                          src={card.src}
                          alt={card.alt}
                          width="600"
                          height="800"
                          decoding="async"
                          fetchPriority={i === 1 ? 'high' : 'auto'}
                        />
                      </div>
                      <figcaption className="card__caption">{card.caption}</figcaption>
                    </figure>
                  </li>
                )
              })}
            </ul>

            <div className="box box--front" aria-hidden="true">
              <div className="box__panel box__panel--left" />
              <div className="box__panel box__panel--right" />
              <div className="box__label">
                <span>handle with care</span>
                <span>✦ BM ✦</span>
              </div>
              <div className="box__flap box__flap--front" />
            </div>

            <Sparkle className="sparkle--1" color="#e7ff7d" />
            <Sparkle className="sparkle--2" color="#ff8ec4" />
            <Sparkle className="sparkle--3" color="#afe3ff" />
            <Sparkle className="sparkle--4" color="#fee593" />
          </div>
        </div>

        <div className="hero__motion">
          <MotionToggle inline />
        </div>
      </div>
    </section>
  )
}
