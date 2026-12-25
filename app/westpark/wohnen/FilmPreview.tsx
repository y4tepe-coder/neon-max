'use client'

import { useEffect, useRef } from 'react'
import s from './Wohnen.module.css'

// Always show the responsive still first. Only fetch the silent establishing shot
// after the initial load, on a wide screen with a fast connection.
export default function FilmPreview() {
  const preview = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = preview.current
    const media = matchMedia('(min-width: 880px) and (prefers-reduced-motion: no-preference)')
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection
    if (
      !video ||
      !window.IntersectionObserver ||
      !media.matches ||
      connection?.saveData ||
      /2g|3g/.test(connection?.effectiveType || '')
    )
      return
    let timer = 0
    let stopped = false
    const stop = () => {
      stopped = true
      window.clearTimeout(timer)
      video.pause()
      delete video.dataset.playing
      if (video.hasAttribute('src')) {
        video.removeAttribute('src')
        video.load()
      }
    }
    function schedule() {
      if (stopped || document.hidden || !video) return
      timer = window.setTimeout(() => {
        if (
          document.hidden ||
          document.querySelector('dialog[open]') ||
          video.getBoundingClientRect().bottom < window.innerHeight * 0.5
        )
          return
        video.muted = true
        video.src = '/atelier/westpark-auftakt.mp4'
        video.play().catch(stop)
      }, 2800)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    })
    observer.observe(video)
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    document.addEventListener('click', stop, true)
    document.addEventListener('visibilitychange', stop)
    media.addEventListener('change', stop)
    return () => {
      stop()
      observer.disconnect()
      window.removeEventListener('load', schedule)
      document.removeEventListener('click', stop, true)
      document.removeEventListener('visibilitychange', stop)
      media.removeEventListener('change', stop)
    }
  }, [])
  return (
    <video
      className={s.teaser}
      aria-hidden="true"
      muted
      playsInline
      preload="none"
      ref={preview}
      onPlaying={(event) => {
        event.currentTarget.dataset.playing = 'true'
      }}
      onEnded={(event) => {
        delete event.currentTarget.dataset.playing
      }}
    />
  )
}
