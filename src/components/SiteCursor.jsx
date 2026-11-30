import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { isMotionOff } from '../lib/motion.js'

/**
 * Custom cursor: a small coral dot with a fading comet trail drawn on a canvas.
 * - Grows over anything interactive (links, buttons, cards).
 * - Shows a label pill when the element (or a parent) has data-cursor-label="…".
 * - Only runs for a real mouse on hover-capable devices; touch/pen keep the normal cursor.
 * - The trail is skipped when animations are paused or reduced motion is on.
 */
const TRAIL_MS = 150
const MAX_POINTS = 48
const INTERACTIVE = 'a, button, summary, [role="button"], [data-cursor-label]'

export default function SiteCursor() {
  const rootRef = useRef(null)
  const labelRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const label = labelRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!root || !label || !ctx) return

    const html = document.documentElement
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let x = -100
    let y = -100
    let visible = false
    let raf = 0
    let points = []
    let currentLabel = ''
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
    }
    resize()

    const clear = () => ctx.clearRect(0, 0, canvas.width, canvas.height)

    const hide = () => {
      visible = false
      points = []
      cancelAnimationFrame(raf)
      raf = 0
      clear()
      root.dataset.visible = 'false'
      root.dataset.hover = 'false'
      root.dataset.label = 'false'
      currentLabel = ''
      html.classList.remove('has-site-cursor')
    }

    const updateTarget = (el) => {
      if (!el || !(el instanceof Element)) return
      const interactive = el.closest(INTERACTIVE)
      const text = el.closest('[data-cursor-label]')?.getAttribute('data-cursor-label') || ''
      root.dataset.hover = interactive ? 'true' : 'false'
      if (text !== currentLabel) {
        currentLabel = text
        label.textContent = text
        root.dataset.label = text ? 'true' : 'false'
      }
    }

    const placeLabel = () => {
      if (!currentLabel) return
      const w = label.offsetWidth
      const h = label.offsetHeight
      // Sits up and to the left, with its right end tucked against the dot.
      let left = -w + 6
      let top = -h - 12
      if (x + left < 8) left = 8 - x
      if (x + left + w > window.innerWidth - 8) left = window.innerWidth - 8 - w - x
      if (y + top < 8) top = 16
      label.style.transform = `translate3d(${left}px, ${top}px, 0)`
    }

    const drawTrail = (now) => {
      clear()
      points = points.filter((p) => now - p.t < TRAIL_MS)
      if (points.length < 2) return false
      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = '#ff5151'
      // Newest point is the live pointer position so the trail meets the dot.
      const pts = [...points, { x, y, t: now }]
      for (let i = 1; i < pts.length; i += 1) {
        const a = pts[i - 1]
        const b = pts[i]
        const life = 1 - (now - a.t) / TRAIL_MS
        if (life <= 0) continue
        ctx.globalAlpha = 0.55 * life
        ctx.lineWidth = 10 * Math.sqrt(life)
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
      ctx.restore()
      return true
    }

    const frame = (now) => {
      raf = 0
      root.style.transform = `translate3d(${x}px, ${y}px, 0)`
      placeLabel()
      const trailing = isMotionOff() ? (clear(), false) : drawTrail(now)
      if (trailing) raf = requestAnimationFrame(frame)
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || !fine.matches) {
        if (visible) hide()
        return
      }
      x = e.clientX
      y = e.clientY
      if (!isMotionOff()) {
        const now = performance.now()
        const events = e.getCoalescedEvents?.() ?? []
        for (const ev of events.length ? events : [e]) points.push({ x: ev.clientX, y: ev.clientY, t: now })
        if (points.length > MAX_POINTS) points = points.slice(-MAX_POINTS)
      }
      updateTarget(e.target)
      if (!visible) {
        visible = true
        root.dataset.visible = 'true'
        html.classList.add('has-site-cursor')
      }
      schedule()
    }

    const onOut = (e) => {
      if (!e.relatedTarget) hide()
    }
    const onDown = (e) => {
      if (e.pointerType !== 'mouse') hide()
      else root.dataset.pressed = 'true'
    }
    const onUp = () => {
      root.dataset.pressed = 'false'
    }
    const onKey = (e) => {
      // Keyboard users get the normal focus ring and native cursor back.
      if (e.key === 'Tab') hide()
    }
    const onScroll = () => {
      if (!visible) return
      updateTarget(document.elementFromPoint(x, y))
      schedule()
    }
    const onVisibility = () => {
      if (document.hidden) hide()
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onMove, { passive: true })
    document.addEventListener('pointerout', onOut)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('blur', hide)
    fine.addEventListener('change', hide)

    return () => {
      hide()
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onMove)
      document.removeEventListener('pointerout', onOut)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
      window.removeEventListener('blur', hide)
      fine.removeEventListener('change', hide)
    }
  }, [])

  return createPortal(
    <>
      <canvas ref={canvasRef} className="cursor-trail" aria-hidden="true" />
      <div ref={rootRef} className="site-cursor" data-visible="false" aria-hidden="true">
        <span ref={labelRef} className="site-cursor__label" />
        <span className="site-cursor__dot" />
      </div>
    </>,
    document.body,
  )
}
