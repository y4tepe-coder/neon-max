'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Projektarchiv from './Projektarchiv'
import s from './Entstehung.module.css'

const steps = [
  {
    name: 'Bauplan', still: 'idee', frame: 0, position: 0,
    alt: 'Foto, Gartenaufnahme und ein Plan mit drei getrennten Zimmern',
    text: 'Im Bauplan der Villa trennen zwei Wände die drei Zimmer zum Garten. Wie würde der Raum wirken, wenn beide Wände wegfallen?',
  },
  {
    name: 'Entwurf', still: 'plan', frame: 69, position: .5,
    alt: 'Der neue Grundriss verbindet Wohnzimmer, Essplatz und Küche.',
    text: 'Im überarbeiteten Entwurf verbinden wir Wohnen und Essen. Wechseln Sie zwischen den Grundrissen und vergleichen Sie die Aufteilung.',
  },
  {
    name: '3D-Modell', still: 'haus', frame: 123, position: 1,
    alt: 'Die Geschosse bilden zusammen das räumliche Modell der Villa.',
    text: 'Ich setze Ihren Entwurf in 3D um. Gehen Sie im Modell vom Sofa zum Esstisch und prüfen Sie, wie viel Platz für den Durchgang bleibt.',
  },
]

// Hold the furnished plan for a moment before lifting the storeys into place.
// Frame numbers refer to the short, independently seekable extract of our film.
const clamp = (n: number) => Math.max(0, Math.min(n, 1))
function frameAt(t: number) {
  return t < .5 ? 69 * clamp((t - .025) / .37) : 69 + 54 * clamp((t - .605) / .355)
}

export default function Verwandlung() {
  const track = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const goTo = useRef<(index: number) => void>()
  const [original, showOriginal] = useState(false)
  const [active, setActive] = useState(0)
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    const area = track.current
    const content = panel.current
    const film = video.current
    if (!area || !content || !film) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const network = (navigator as Navigator & { connection?: { saveData?: boolean, effectiveType?: string } }).connection
    const economical = network?.saveData || network?.effectiveType?.includes('2g')
    let enabled = false
    let near = false
    let failedToLoad = false
    let stopped = false
    let timer = 0
    let target = 0
    let current = 0
    let previous = 0
    let frame = 0
    let lastStep = -1
    let start = 0
    let distance = 0
    let lastTime = 0
    let request = 0
    let pending = 0

    const seek = () => {
      if (!enabled || stopped || failedToLoad || film.seeking || film.readyState < 1) return
      const time = frame / 30 + .002
      if (Math.abs(time - film.currentTime) > .014) film.currentTime = time
      else if (film.readyState >= 2) setAvailable(true)
    }
    const draw = (now: number) => {
      const delta = Math.min(55, now - lastTime || 16)
      lastTime = now
      request = 0
      if (enabled && near && Math.abs(target - current) > .001) {
        current += (target - current) * (1 - Math.exp(-delta / 76))
        request = requestAnimationFrame(draw)
      } else current = target
      // The first wipe changes the use of the rooms. The second moves into 3D.
      frame = Math.round(frameAt(current))
      const step = frame < 60 ? 0 : frame < 78 ? 1 : 2
      if (lastStep !== step) {
        lastStep = step
        setActive(step)
        showOriginal(false)
      }
      content.style.setProperty('--position', String(current))
      seek()
    }
    const move = (p: number) => {
      target = clamp(p)
      if (!request) { lastTime = performance.now(); request = requestAnimationFrame(draw) }
    }
    const scroll = () => {
      pending = 0
      if (!distance) return
      const position = clamp((window.scrollY - start) / distance)
      if (previous !== position) { previous = position; move(position) }
    }
    const onScroll = () => { if (!pending && distance) pending = requestAnimationFrame(scroll) }
    const source = () => {
      window.clearTimeout(timer)
      // Passing this section on the way to the live model should be free.
      if (enabled && near && !failedToLoad && !film.getAttribute('src')) {
        timer = window.setTimeout(() => {
          film.src = matchMedia('(max-width:700px)').matches ? '/raum/aufbau-800.mp4' : '/raum/aufbau-1280.mp4'
          film.load()
        }, 150)
      }
    }
    const measure = () => {
      enabled = !motion.matches && !economical && !stopped
      const height = content.offsetHeight
      const fit = window.innerHeight - height > 104
      const pin = fit && enabled
      area.dataset.pin = String(pin)
      content.style.setProperty('--panel', height + 'px')
      const y = area.getBoundingClientRect().top + window.scrollY
      const top = parseFloat(getComputedStyle(content).top) || 0
      const travel = pin ? Math.max(0, area.offsetHeight - height) : 0
      const before = area.parentElement ? parseFloat(getComputedStyle(area.parentElement).paddingTop) : 0
      const after = area.parentElement ? parseFloat(getComputedStyle(area.parentElement).paddingBottom) : 0
      // Each stop should fill the viewport with the worktable, including the end stops.
      const intro = Math.max(0, Math.min(travel * .2, top - before + 5))
      const outro = Math.max(0, Math.min(travel * .2, window.innerHeight - top - height - after + 5))
      start = y - top + intro
      distance = travel - intro - outro
      if (!enabled) setAvailable(false)
      else seek()
      if (distance) { previous = -1; onScroll() }
      source()
    }
    const observe = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting
      source()
    }, { rootMargin: '0px 0px -100px' })
    // Apply layout changes on the next frame instead of writing sticky
    // dimensions in the same ResizeObserver notification that measured them.
    let layout = 0
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(layout)
      layout = requestAnimationFrame(measure)
    })
    const failed = () => { failedToLoad = true; setAvailable(false) }
    goTo.current = index => {
      const t = steps[index].position
      if (distance) {
        const dest = start + distance * t
        if (Math.abs(window.scrollY - dest) > 1) window.scrollTo({ top: dest, behavior:'smooth' })
        else move(t)
      } else move(t)
    }
    resize.observe(content)
    observe.observe(content)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    motion.addEventListener('change', measure)
    film.addEventListener('loadedmetadata', seek)
    film.addEventListener('loadeddata', seek)
    film.addEventListener('seeked', seek)
    film.addEventListener('error', failed)
    measure()
    return () => {
      stopped = true
      goTo.current = undefined
      resize.disconnect()
      cancelAnimationFrame(layout)
      observe.disconnect()
      window.clearTimeout(timer)
      cancelAnimationFrame(pending)
      cancelAnimationFrame(request)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
      motion.removeEventListener('change', measure)
      film.removeEventListener('loadedmetadata', seek)
      film.removeEventListener('loadeddata', seek)
      film.removeEventListener('seeked', seek)
      film.removeEventListener('error', failed)
    }
  }, [])

  function compare(old: boolean) {
    showOriginal(old)
    goTo.current?.(1)
  }

  return (
    <section className={s.story} id="entstehung" aria-labelledby="entwicklung" data-nav-theme="light">
      <div className={s.track} ref={track}>
        <div className={s.panel} ref={panel}>
          <div className={s.heading}>
            <p className={s.label}>So entsteht der Rundgang</p>
            <h2 id="entwicklung">Drei Zimmer. <br />Ein Wohnraum.</h2>
          </div>
          <div className={s.drawing}>
            <div className={s.paper} role="img" id="zeichnung" data-before={original}
              aria-label={original ? 'Drei Zimmer im ursprünglichen Plan. Beide Trennwände sind grün markiert.' : steps[active].alt}>
              <Image width={1280} height={720} src={'/raum/aufbau-' + steps[active].still + '.webp'} alt="" unoptimized />
              <video preload="auto" ref={video} muted playsInline tabIndex={-1} data-ready={available} aria-hidden />
              {active === 1 && <Image className={s.before} width={1280} height={720} src="/raum/vergleich.webp" alt="" unoptimized />}
            </div>
            {active === 1 && (
              <div className={s.compare} role="group" aria-label="Aufteilung vergleichen" data-before={original}>
                <button type="button" aria-controls="zeichnung" aria-pressed={original} onClick={() => compare(true)}>Mit Trennwänden</button>
                <button type="button" aria-controls="zeichnung" aria-pressed={!original} onClick={() => compare(false)}>Offen</button>
              </div>
            )}
          </div>
          <div className={s.explain}>
            <div className={s.controls} role="group" aria-label="Schritt auswählen">
              {steps.map(({ name }, index) =>
                <button type="button" key={name} aria-pressed={active === index} aria-controls="zeichnung erklaerung"
                  onClick={() => { showOriginal(false); goTo.current?.(index) }}>{name}</button>)}
            </div>
            <div className={s.descriptions} id="erklaerung" aria-live="polite" aria-atomic>
              {steps.map(({ name, text }, index) => (
                <p key={name} aria-hidden={active !== index}>{text}</p>
              ))}
            </div>
            <Projektarchiv />
            <noscript>
              <style>{'[id="entstehung"] :is([role="group"],button,#erklaerung){display:none!important}'}</style>
              {steps.map(({ name, text }) => <p key={name}>{text}</p>)}
            </noscript>
          </div>
        </div>
      </div>
    </section>
  )
}
