/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { ArrowDown, Play } from 'lucide-react'
import Beginn from '@/components/rundgang/Beginn'
import Launchfilm from '@/components/raum/Launchfilm'
import s from './Villa.module.css'

// The camera path is the local villa render (two cuts at 6 and 9.5 seconds).
// Scroll seeks a silent, half-duration export. The full film remains opt-in.
const base = '/atelier/film/obstgarten-'
const portrait = '(max-aspect-ratio: 4/5)'
const shots = [
  ['Gartenseite', 'Villa am', 'Obstgarten'],
  ['Esszimmer', 'Licht am', 'Esstisch'],
  ['Abendansicht', 'Die blaue', 'Stunde'],
]

function useFilm() {
  const segment = useRef<HTMLElement>(null)
  const camera = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const track = segment.current!
    const film = camera.current!
    const panel = film.parentElement!
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const narrow = matchMedia(portrait)
    const network = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string }
      }
    ).connection
    const slow = network?.saveData || /2g|3g/.test(network?.effectiveType || '')
    let frame = 0
    let near = false
    let target = 0
    let progress = 0
    let enabled = false
    let last = -1
    let active = -1
    let fired = false
    let first = true
    let skipping = false
    let lastTime = 0

    function seek() {
      if (
        !enabled ||
        !near ||
        document.hidden ||
        !Number.isFinite(film.duration) ||
        film.seeking ||
        film.readyState < 1
      )
        return
      const end = Math.max(0, film.duration - 1 / 24)
      // Seek on frame boundaries. Only the newest position is queued while
      // WebKit is decoding, including when the user scrolls back to the start.
      const seconds = Math.round(progress * end * 24) / 24
      if (Math.abs(film.currentTime - seconds) < 0.015) return
      try {
        film.currentTime = seconds
      } catch {
        fallback()
      }
    }
    function ready() {
      if (!enabled || !film.getAttribute('src')) return
      film.dataset.visible = 'true'
      // Match the caption to the decoded shot, even on a slow connection.
      const index = film.currentTime < 3 ? 0 : film.currentTime < 4.75 ? 1 : 2
      if (index !== active) {
        panel.dataset.shot = String(index)
        active = index
      }
      seek()
    }
    function skip() {
      if (!fired) skipping = true
    }
    function manual() {
      skipping = false
    }
    function request() {
      if (!frame && enabled && near && !document.hidden) frame = requestAnimationFrame(draw)
    }
    function draw(now: number) {
      frame = 0
      if (!enabled || !near || document.hidden) return
      const rect = track.getBoundingClientRect()
      const distance = Math.max(1, rect.height - panel.offsetHeight)
      target = Math.max(0, Math.min(1, -rect.top / distance))
      // The poster and the first frame are identical. A reader who opens
      // the model or jumps to the photos needs no video download.
      if (!fired && !skipping && target > 0.001 && rect.bottom > 0) {
        fired = true
        film.muted = true
        film.src = base + (narrow.matches ? 'hoch' : 'quer') + '.mp4'
        film.load()
      }
      const dt = Math.min(56, now - lastTime)
      lastTime = now
      progress =
        first || Math.abs(target - progress) < 0.0005
          ? target
          : progress + (target - progress) * (1 - Math.exp(-dt / 65))
      first = false
      if (last !== progress) {
        panel.style.setProperty('--p', progress.toFixed(5))
        last = progress
      }
      seek()
      if (progress !== target) request()
    }
    function fallback() {
      enabled = false
      cancelAnimationFrame(frame)
      frame = 0
      const rect = track.getBoundingClientRect()
      const lost = rect.height - panel.offsetHeight
      delete film.dataset.visible
      panel.dataset.shot = '0'
      panel.style.removeProperty('--p')
      track.dataset.still = 'true'
      // If the file failed after the visitor passed the fold, keep their
      // reading position instead of pulling the next section up beneath them.
      if (lost > 1 && rect.top < 0) window.scrollBy({ top: -Math.min(lost, -rect.top), behavior: 'instant' })
      if (film.hasAttribute('src')) {
        film.removeAttribute('src')
        film.load()
      }
    }
    function reset() {
      if (slow || !motion.matches || !window.IntersectionObserver) return fallback()
      enabled = true
      active = last = -1
      first = true
      fired = false
      panel.dataset.shot = '0'
      delete track.dataset.still
      delete film.dataset.visible
      request()
    }
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver(
        ([entry]) => {
          near = entry.isIntersecting
          request()
        },
        { rootMargin: '150px 0px' },
      )
    observer?.observe(track)
    const shortcuts = track.querySelectorAll('a[href="#ansichten"],a[href="#simulation"]')
    shortcuts.forEach((link) => link.addEventListener('click', skip))
    window.addEventListener('wheel', manual, { passive: true })
    window.addEventListener('touchstart', manual, { passive: true })
    window.addEventListener('keydown', manual)
    film.addEventListener('loadedmetadata', seek)
    film.addEventListener('loadeddata', ready)
    film.addEventListener('seeked', ready)
    film.addEventListener('error', fallback)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    document.addEventListener('visibilitychange', request)
    motion.addEventListener('change', reset)
    narrow.addEventListener('change', reset)
    reset()
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      shortcuts.forEach((link) => link.removeEventListener('click', skip))
      window.removeEventListener('wheel', manual)
      window.removeEventListener('touchstart', manual)
      window.removeEventListener('keydown', manual)
      film.removeEventListener('loadedmetadata', seek)
      film.removeEventListener('loadeddata', ready)
      film.removeEventListener('seeked', ready)
      film.removeEventListener('error', fallback)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      document.removeEventListener('visibilitychange', request)
      motion.removeEventListener('change', reset)
      narrow.removeEventListener('change', reset)
      film.removeAttribute('src')
      film.load()
    }
  }, [])
  return { segment, camera }
}

export default function Sequence() {
  const { segment, camera } = useFilm()
  return (
    <section id="villa" className={s.sequence} aria-labelledby="v-title" ref={segment}>
      <noscript>
        <style>{'#villa {height:auto!important} [data-scroll-film] {display:none!important}'}</style>
      </noscript>
      <div className={s.stage} data-shot="0">
        <picture>
          <source media={portrait} type="image/avif" srcSet={base + 'hoch.avif'} />
          <source media={portrait} srcSet={base + 'hoch.webp'} />
          <source type="image/avif" srcSet={base + 'quer.avif'} />
          <img
            src={base + 'quer.webp'}
            alt="Die gläserne Gartenfassade der Villa mit Terrasse vor dem Obstbaum"
            width={1536}
            height={864}
            fetchPriority="high"
          />
        </picture>
        <video aria-hidden="true" ref={camera} preload="auto" playsInline muted disablePictureInPicture />
        <header className={s.header}>
          <Link
            prefetch={false}
            href="/projekte"
            className={s.mark}
            aria-label="Zurück zu NEON BW – Projekte"
          >
            <svg viewBox="0 0 70 54" aria-hidden fill="none" stroke="currentColor">
              <path d="M1 4H19M28 4H44M7 4L23 48 40 4M10 4L24 43" strokeWidth="1.6" />
              <ellipse cx="45" cy="31" rx="18" ry="20" strokeWidth="1.5" />
              <path d="M45 11C68 11 68 51 45 51" strokeWidth="1.6" />
            </svg>
          </Link>
          <nav aria-label="Villa am Obstgarten">
            <a href="#ansichten">Ansichten</a>
            <Launchfilm captions triggerClass={s.sound} inquiry="/3d-visualisierung#kontakt-formular">
              <Play fill="currentColor" size={13} aria-hidden /> Film mit Ton
            </Launchfilm>
            <Beginn project="villa" className={s.enter} label="In 3D betreten" />
          </nav>
        </header>
        <div className={s.titles}>
          {shots.map(([key, first, second], i) => {
            const Title = i === 0 ? 'h1' : 'p'
            return (
              <div key={key} aria-hidden={i === 0 ? undefined : true}>
                <Title id={i === 0 ? 'v-title' : undefined}>
                  <span>{first}</span> <span>{second}</span>
                </Title>
              </div>
            )
          })}
        </div>
        <div className={s.track} data-scroll-film>
          <div className={s.line}>
            <i />
          </div>
          <div className={s.counter} aria-hidden>
            {shots.map(([key], i) => (
              <span key={key}>
                0{i + 1}
                <b>/</b>
                {key}
              </span>
            ))}
          </div>
          <a href="#ansichten">
            <span>Zum Haus</span> <ArrowDown size={19} strokeWidth={1.6} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
