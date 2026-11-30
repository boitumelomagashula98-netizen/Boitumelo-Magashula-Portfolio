import { setUserPaused, useReducedMotionPref, useUserPaused } from '../lib/motion.js'

const PauseIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
)
const PlayIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 4.5v15l12-7.5z" />
  </svg>
)

/** Pause/resume all site animations. `inline` shows a text label (used under the hero). */
export default function MotionToggle({ inline = false }) {
  const paused = useUserPaused()
  const reduced = useReducedMotionPref()
  const off = paused || reduced
  const title = reduced
    ? 'Animations paused by your reduced-motion setting'
    : paused
      ? 'Play site animations'
      : 'Pause site animations'
  const size = inline ? 13 : 16

  return (
    <button
      type="button"
      className={inline ? 'motion-toggle motion-toggle--inline' : 'motion-toggle'}
      aria-pressed={off}
      aria-label={inline ? undefined : title}
      title={title}
      disabled={reduced}
      onClick={() => setUserPaused(!paused)}
    >
      {off ? <PlayIcon size={size} /> : <PauseIcon size={size} />}
      {inline && <span>{reduced ? 'animations paused' : paused ? 'play animations' : 'pause animations'}</span>}
    </button>
  )
}
