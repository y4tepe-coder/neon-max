/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import strip from './band.json'
import s from './Hero.module.css'

// band.json also drives the offline image export. A website capture opens that
// website, while a room with a known camera position opens the actual room.
const destinations: Record<string, [title: string, href: string, detail: string]> = {
  'rem-haus': ['Doppelhaus im Remstal', '/doppelhaus', 'Gartenseite'],
  west: ['Westpark', '/westpark/wohnen', 'Projektwebsite'],
  'wp-hof': ['Westpark', '/westpark', 'Blick in den Innenhof'],
  'rem-terrasse': ['Doppelhaus im Remstal', '/doppelhaus?haus=A&raum=terrasse', 'Terrasse in 3D'],
  'envt-desktop': ['EnVT', 'https://envt.de/', 'Website der Energieberatung in neuem Tab öffnen'],
  'wp-licht': ['Westpark', '/westpark', 'Wohnquartier im Abendlicht'],
  'vo-fassade': ['Villa am Obstgarten', '/villa-am-obstgarten', 'Projektfilm und 3D-Modell'],
  'rem-wohnen': ['Doppelhaus im Remstal', '/doppelhaus?haus=A&raum=wohnen', 'Wohnbereich in 3D'],
}

// All panels share one timeline, with the angular offsets defined by CSS.
// Cache the animations once per gesture so moving never forces a layout.
function timeline(root: HTMLElement) {
  const frames = Array.from(root.querySelectorAll<HTMLElement>('[data-motif]'))
  const animations = frames.flatMap((frame) => frame.getAnimations())
  const duration = animations[0]?.effect?.getTiming().duration
  if (typeof duration !== 'number' || !duration) return
  const step = duration / strip.length
  return {
    position: Number(animations[0].currentTime) / step,
    width: frames[0].offsetWidth,
    seek(index: number) {
      const time = (((index % strip.length) + strip.length) % strip.length) * step
      for (const animation of animations) animation.currentTime = time
    },
  }
}

function Reel() {
  const reel = useRef<HTMLDivElement>(null)
  const drag = useRef<{
    id: number
    x: number
    y: number
    track: NonNullable<ReturnType<typeof timeline>>
  }>()
  const moved = useRef(false)
  const [mode, setMode] = useState<'pending' | 'turning' | 'still'>('pending')
  const [visible, setVisible] = useState(false)
  const [paused, pause] = useState(false)
  const [pointing, point] = useState(false)
  const [keyboard, focus] = useState(false)
  const [ready, prepare] = useState(false)
  const [wide, sides] = useState(false)
  const turning = mode === 'turning'
  const running = turning && visible && !paused && !pointing && !keyboard
  useEffect(() => {
    const el = reel.current
    const network = (
      navigator as Navigator & {
        connection?: { effectiveType?: string; saveData?: boolean }
      }
    ).connection
    if (
      !el ||
      !window.IntersectionObserver ||
      network?.saveData ||
      /2g|3g/.test(network?.effectiveType || '')
    ) {
      setMode('still')
      return
    }

    const desktop = matchMedia('(min-width: 651px), (orientation: landscape)')
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    const update = () => {
      const active = inView && !document.hidden
      setVisible(active)
      setMode(still.matches ? 'still' : 'turning')
      if (!active) point(false)
      if (active && desktop.matches) sides(true)
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    observer.observe(el)
    update()
    document.addEventListener('visibilitychange', update)
    still.addEventListener('change', update)
    desktop.addEventListener('change', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      still.removeEventListener('change', update)
      desktop.removeEventListener('change', update)
    }
  }, [])

  // Wait for actual movement before fetching the far side of the band.
  const remaining = useRef(3600)
  useEffect(() => {
    if (!running || ready) return
    const start = performance.now()
    const timer = window.setTimeout(() => prepare(true), Math.max(0, remaining.current))
    return () => {
      remaining.current -= performance.now() - start
      clearTimeout(timer)
    }
  }, [running, ready])

  // Tab brings the focused project to the middle immediately, and
  // rotation resumes there when focus leaves.
  function center(link: HTMLAnchorElement, index: number) {
    if (!link.matches(':focus-visible')) return
    if (!turning) {
      link.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' })
      return
    }
    focus(true)
    prepare(true)
    if (reel.current) timeline(reel.current)?.seek(index)
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    moved.current = false
    if (!turning) return
    const track = timeline(event.currentTarget)
    if (!track) return
    point(true)
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, track }
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    if (gesture?.id !== event.pointerId) return
    const delta = gesture.x - event.clientX
    if (!moved.current) {
      if (Math.abs(delta) < 8 || Math.abs(delta) < Math.abs(gesture.y - event.clientY)) return
      moved.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
      prepare(true)
    }
    const { track } = gesture
    track.seek(track.position + delta / track.width)
  }

  function release() {
    drag.current = undefined
    point(false)
  }

  return (
    <div className={s.sequence} ref={reel} data-running={running} data-mode={mode}>
      <div className={s.screen} role="group" aria-label="Ausgewählte Projekte">
        <div
          className={s.arc}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={(event) => {
            drag.current = undefined
            if (event.pointerType !== 'mouse') point(false)
          }}
          onPointerLeave={release}
          onPointerCancel={release}
          onClickCapture={(event) => {
            if (event.detail && moved.current) event.preventDefault()
          }}
        >
          {strip.map((name, i) => {
            const offset = i > 4 ? i - strip.length : i
            const base = '/atelier/band/' + name
            const sizes = '(max-width: 650px) 58vw, (max-width: 980px) 42vw, (min-width: 1800px) 655px, 38vw'
            const [title, href, detail] = destinations[name]
            const website = name === 'west' || name === 'envt-desktop'
            const load = Math.abs(offset) <= 1 || (turning && (ready || (wide && Math.abs(offset) <= 2)))
            return (
              <div
                key={name}
                data-motif={name}
                data-discipline={website ? 'webdesign' : '3d'}
                className={s.frame}
                style={{ '--offset': offset } as CSSProperties}
              >
                {load && (
                  <a
                    className={s.project}
                    href={href}
                    draggable={false}
                    {...(href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    onPointerMove={(event) => {
                      if (event.pointerType === 'mouse') point(true)
                    }}
                    onFocus={(event) => center(event.currentTarget, i)}
                    onBlur={() => focus(false)}
                  >
                    <picture>
                      <source
                        type="image/avif"
                        srcSet={base + '-440.avif 440w, ' + base + '-800.avif 800w'}
                        sizes={sizes}
                      />
                      <img
                        src={base + '-440.webp'}
                        srcSet={base + '-440.webp 440w, ' + base + '-800.webp 800w'}
                        sizes={sizes}
                        width={800}
                        height={500}
                        alt=""
                        draggable={false}
                        fetchPriority={i === 0 ? 'high' : Math.abs(offset) > 1 ? 'low' : 'auto'}
                      />
                    </picture>
                    <span className={s.caption}>
                      <span>
                        {website && <small>Webdesign</small>} {title}
                      </span>
                      <ArrowUpRight size={19} strokeWidth={2} aria-hidden />
                    </span>
                    <span className="sr-only"> · {detail}</span>
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </div>
      <div className={s.end}>
        <ArrowDown className={s.arrow} strokeWidth={1.3} aria-hidden />
        {turning && (
          <button
            type="button"
            onClick={() => pause(!paused)}
            aria-label={paused ? 'Bilder weiterlaufen lassen' : 'Bilder anhalten'}
            className={s.pause}
          >
            {paused ? (
              <Play size={14} fill="currentColor" aria-hidden />
            ) : (
              <Pause size={14} fill="currentColor" aria-hidden />
            )}
          </button>
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="start" data-nav-theme="dark" className={s.hero} aria-labelledby="angebot">
      <div className={s.inner}>
        <h1 id="angebot">
          3D-Visualisierung
          <br />{' '}
          <span>
            &amp; Webdesign<b>.</b>
          </span>
        </h1>
        <p>Ich mache Gebäude vor Baubeginn begehbar und gestalte Websites für Unternehmen.</p>
      </div>
      <Reel />
    </section>
  )
}
