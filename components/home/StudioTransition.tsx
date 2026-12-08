'use client'

import { useEffect, useId, useRef } from 'react'
import styles from './StudioTransition.module.css'

const unit = (value: number) => Math.min(1, Math.max(0, value))
function ease(value: number) {
  const t = unit(value)
  return t * t * (3 - 2 * t)
}

export default function StudioTransition() {
  const panel = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLSpanElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const disc = useRef<SVGCircleElement>(null)
  const opening = useRef<SVGCircleElement>(null)
  const statement = useRef<HTMLSpanElement>(null)
  const id = useId()
  const apertureId = `aperture-${id.replace(/[^\w-]/g, '')}`
  const fillId = `lime-${apertureId}`

  useEffect(() => {
    const section = panel.current, seed = dot.current, layer = overlay.current
    const circle = disc.current, hole = opening.current, text = statement.current
    if (!section || !seed || !layer || !circle || !hole || !text || !('IntersectionObserver' in window)) return

    const staticMode = window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
    let frame = 0
    let nearby = false

    function paint() {
      frame = 0
      if (!section || !seed || !layer || !circle || !hole || !text) return
      if (staticMode.matches || !nearby || layer.ownerDocument.visibilityState === 'hidden') {
        delete layer.dataset.active
        return
      }

      const bounds = seed.getBoundingClientRect()
      const h = window.innerHeight
      const w = document.documentElement.clientWidth
      const originY = bounds.top + bounds.height / 2
      // Measure the real studio label as it scrolls into view. No spacer or pinned section.
      const progress = (h * .86 - originY) / (h * .59)
      const focus = document.activeElement
      const keyboardFocus = focus instanceof HTMLElement && focus.matches(':focus-visible') && !!focus.closest('main a, main button, main input, main textarea')
      if (progress <= 0 || progress >= 1 || keyboardFocus) {
        delete layer.dataset.active
        return
      }

      const grow = ease(progress / .43)
      const seedX = bounds.left + bounds.width / 2
      const x = seedX * (1 - grow) + w * .5 * grow
      const y = originY * (1 - grow) + h * .5 * grow
      const viewportRadius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 3
      const radius = bounds.width / 2 + (viewportRadius - bounds.width / 2) * grow * grow
      const reveal = ease((progress - .64) / .36)
      circle.setAttribute('cx', x.toFixed(2))
      circle.setAttribute('cy', y.toFixed(2))
      circle.setAttribute('r', radius.toFixed(2))
      hole.setAttribute('cx', (w / 2).toFixed(2))
      const revealY = h * .61
      hole.setAttribute('cy', revealY.toFixed(2))
      hole.setAttribute('r', (reveal * (Math.hypot(w / 2, revealY) + 3)).toFixed(2))
      const appearance = ease((progress - .31) / .11)
      const opacity = appearance * (1 - ease((progress - .61) / .08))
      text.style.opacity = opacity.toFixed(3)
      text.style.transform = `scale(${(.94 + appearance * .06 + reveal * .035).toFixed(4)})`
      layer.dataset.active = ''
    }

    function queue() { if (!frame) frame = requestAnimationFrame(paint) }
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting
      if (nearby) {
        window.addEventListener('scroll', queue, { passive: true })
      } else {
        window.removeEventListener('scroll', queue)
      }
      queue()
    }, { rootMargin: '80% 0px' })
    function configure() {
      if (!section || !layer) return
      observer.disconnect()
      nearby = false
      delete layer.dataset.active
      window.removeEventListener('scroll', queue)
      if (!staticMode.matches) observer.observe(section)
    }

    configure()
    staticMode.addEventListener('change', configure)
    window.addEventListener('resize', queue)
    document.addEventListener('visibilitychange', queue)
    document.addEventListener('focusin', queue)
    document.addEventListener('focusout', queue)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      document.removeEventListener('visibilitychange', queue)
      document.removeEventListener('focusin', queue)
      document.removeEventListener('focusout', queue)
      staticMode.removeEventListener('change', configure)
      delete layer.dataset.active
    }
  }, [])

  return (
    <div ref={panel} id="entdecken">
      <p className={`studio-label ${styles.label}`}>
        <span ref={dot} className={styles.dot} aria-hidden="true" />
        Über mich
      </p>
      <div ref={overlay} className={styles.overlay} aria-hidden="true">
        <svg className={styles.surface} width="100%" height="100%" focusable="false">
          <defs>
            <radialGradient id={fillId} cx="46%" cy="39%" r="73%">
              <stop offset="0" stopColor="#deff91" />
              <stop offset=".58" stopColor="#c5f74f" />
              <stop offset="1" stopColor="#afde3f" />
            </radialGradient>
            <mask id={apertureId} x="0" y="0" width="100%" height="100%" maskUnits="userSpaceOnUse" style={{ maskType: 'luminance' }}>
              <rect width="100%" height="100%" fill="white" />
              <circle ref={opening} r="0" fill="black" />
            </mask>
          </defs>
          <g mask={`url(#${apertureId})`}>
            <circle ref={disc} r="0" fill={`url(#${fillId})`} />
          </g>
        </svg>
        <span ref={statement} className={styles.headline}>Vom ersten Entwurf<br />zur eigenen Website</span>
      </div>
    </div>
  )
}
