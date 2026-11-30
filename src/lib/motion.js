import { useSyncExternalStore } from 'react'

/**
 * Site-wide motion state.
 * Motion is "off" when the visitor pressed "pause animations" (remembered for the tab session)
 * or when the OS asks for reduced motion. <html data-motion="paused|on"> mirrors it for CSS.
 */
const KEY = 'bm-motion-paused'
const EVENT = 'bm-motion-change'
const QUERY = '(prefers-reduced-motion: reduce)'

let userPaused = false
try {
  userPaused = sessionStorage.getItem(KEY) === 'true'
} catch {
  /* storage blocked — default to playing */
}

const media = () => window.matchMedia(QUERY)
export const prefersReducedMotion = () => media().matches
export const isUserPaused = () => userPaused
export const isMotionOff = () => userPaused || prefersReducedMotion()

export function syncMotionAttribute() {
  const root = document.documentElement
  root.dataset.motion = userPaused ? 'paused' : 'on'
  root.dataset.reducedMotion = String(prefersReducedMotion())
}

function subscribe(callback) {
  const mq = media()
  const handle = () => {
    syncMotionAttribute()
    callback()
  }
  mq.addEventListener('change', handle)
  window.addEventListener(EVENT, handle)
  return () => {
    mq.removeEventListener('change', handle)
    window.removeEventListener(EVENT, handle)
  }
}

export function setUserPaused(value) {
  userPaused = value
  try {
    sessionStorage.setItem(KEY, String(value))
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT))
}

export const useMotionOff = () => useSyncExternalStore(subscribe, isMotionOff, () => true)
export const useUserPaused = () => useSyncExternalStore(subscribe, isUserPaused, () => false)
export const useReducedMotionPref = () => useSyncExternalStore(subscribe, prefersReducedMotion, () => true)
