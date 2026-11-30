import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { hero } from '../data/content.js'
import { isMotionOff, useMotionOff } from '../lib/motion.js'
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

/**
 * Card positions inside the 760×640 stage.
 * x/y/rot: where the card sits in the box after the intro.
 * out: where it lands when clicked (offset from x/y), relative rotation, scale and stacking.
 *   1st card → left of the box, 2nd → right of the box, 3rd → in front of the box.
 */
const CARD_LAYOUT = [
  { x: 120, y: 150, rot: -9, fromX: 60, fromY: 170, fromRot: 6, delay: 1.05, float: 0, out: { x: -185, y: 160, rot: 4, scale: 0.92, z: 5, hop: 150 } },
  { x: 275, y: 92, rot: 2.5, fromX: 0, fromY: 190, fromRot: -4, delay: 1.2, float: 1.4, out: { x: 335, y: 218, rot: 4, scale: 0.92, z: 5, hop: 190 } },
  { x: 430, y: 160, rot: 8.5, fromX: -60, fromY: 170, fromRot: -6, delay: 1.35, float: 0.7, out: { x: -155, y: 168, rot: -10.5, scale: 1, z: 7, hop: 170 } },
]

function jumpTarget(l, out) {
  if (!out) return { x: 0, y: 0, rotate: 0, scale: 1 }
  const o = l.out
  // Arc: up and over the box wall, a little squash on landing.
  return {
    x: [0, o.x * 0.55, o.x, o.x],
    y: [0, -o.hop, o.y + 6, o.y],
    rotate: [0, o.rot * 1.6, o.rot, o.rot],
    scale: [1, 1.06, o.scale * 1.02, o.scale],
  }
}

function jumpBack(l) {
  const o = l.out
  return {
    x: [o.x, o.x * 0.45, 0],
    y: [o.y, -l.out.hop * 0.8, 0],
    rotate: [o.rot, o.rot * 0.5, 0],
    scale: [o.scale, 1.04, 1],
  }
}

export default function Hero() {
  // If motion is already off on load, skip the intro and show the finished scene.
  const [skipIntro] = useState(() => isMotionOff())
  const motionOff = useMotionOff()
  const [introDone, setIntroDone] = useState(skipIntro)
  const [out, setOut] = useState([false, false, false])
  const [moved, setMoved] = useState([false, false, false])

  useEffect(() => {
    if (introDone) return
    const t = setTimeout(() => setIntroDone(true), 2700)
    return () => clearTimeout(t)
  }, [introDone])

  const toggle = (i) => {
    setOut((prev) => prev.map((v, j) => (j === i ? !v : v)))
    setMoved((prev) => prev.map((v, j) => (j === i ? true : v)))
  }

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

            <ul className="cards" aria-label="Photos of Boitumelo. Click a photo to take it out of the box.">
              {hero.cards.map((card, i) => {
                const l = CARD_LAYOUT[i]
                const isOut = out[i]
                return (
                  <li
                    key={card.src}
                    className={`card${isOut ? ' card--out' : ''}`}
                    style={{
                      left: `${l.x}px`,
                      top: `${l.y}px`,
                      zIndex: isOut ? l.out.z : 1,
                      '--rot': `${l.rot}deg`,
                      '--from-x': `${l.fromX}px`,
                      '--from-y': `${l.fromY}px`,
                      '--from-rot': `${l.fromRot}deg`,
                      '--delay': `${l.delay}s`,
                      '--float-delay': `${l.float}s`,
                    }}
                  >
                    <motion.button
                      type="button"
                      className="card__button"
                      aria-pressed={isOut}
                      aria-label={`${card.caption}: ${isOut ? 'put the photo back in the box' : 'take the photo out of the box'}`}
                      data-cursor-label={isOut ? 'Back in the box' : `${card.caption} · click me`}
                      disabled={!introDone}
                      onClick={() => toggle(i)}
                      initial={false}
                      animate={isOut ? jumpTarget(l, true) : moved[i] ? jumpBack(l) : jumpTarget(l, false)}
                      transition={
                        motionOff
                          ? { duration: 0 }
                          : isOut
                            ? { duration: 0.85, times: [0, 0.45, 0.85, 1], ease: ['easeOut', 'easeIn', 'easeOut'] }
                            : { duration: 0.7, times: [0, 0.45, 1], ease: ['easeOut', 'easeIn'] }
                      }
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
                    </motion.button>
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
            <Sparkle className="sparkle--2" color="#7cc8f5" />
            <Sparkle className="sparkle--3" color="#afe3ff" />
            <Sparkle className="sparkle--4" color="#fee593" />
          </div>
        </div>

        <p className="hero__hint">Psst, click a photo to unbox it</p>
        <div className="hero__motion">
          <MotionToggle inline />
        </div>
      </div>
    </section>
  )
}
