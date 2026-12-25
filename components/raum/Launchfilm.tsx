'use client'

import { useRef, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Play, X } from 'lucide-react'
import { villa } from '@/lib/bereiche'
import { filme } from '@/lib/filme'
import { namen, type Projekt } from '@/components/rundgang/typen'
import s from './Film.module.css'
import type { Start } from './szenen'

type FilmProps = {
  captions: boolean
  project?: Projekt
  children?: ReactNode
  triggerClass?: string
  inquiry?: string
  explore?: Start
  onView?: (playing: boolean) => void
}

export default function Launchfilm({
  project = 'villa',
  captions,
  children,
  triggerClass,
  explore,
  onView,
  inquiry = '/kontakt?thema=3d',
}: FilmProps) {
  const { path, label } = filme[project]
  const box = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const returning = useRef(true)
  const film = useRef<HTMLVideoElement>(null)
  const [unavailable, setUnavailable] = useState(false)
  const [session, setSession] = useState(0)

  function start() {
    const video = film.current
    if (!video || !box.current) return
    setUnavailable(false)
    returning.current = true
    box.current.showModal()
    onView?.(true)
    const track = video.querySelector('track')
    if (track) track.src = path + '.vtt'
    video.src = path + '.mp4'
    // Keep playback in the user's click event, including on iOS.
    video.play().catch(() => {
      /* Native controls remain usable if playback needs a second tap. */
    })
  }

  function stop() {
    const video = film.current
    if (!video || box.current?.open) return
    video.pause()
    onView?.(false)
    video.removeAttribute('src')
    video.load()
    // WebKit can stall on the first frame if a detached source is reused with captions.
    setSession((previous) => previous + 1)
    setUnavailable(false)
    if (returning.current) opener.current?.focus({ preventScroll: true })
  }

  function close() {
    film.current?.pause()
    box.current?.close()
  }

  function followLink() {
    returning.current = false
    close()
  }

  const trigger = children ?? (
    <>
      <Play size={14} strokeWidth={1.6} fill="currentColor" aria-hidden /> Film ansehen
    </>
  )
  return (
    <>
      <button
        ref={opener}
        className={triggerClass || s.launch}
        type="button"
        data-launch-open
        onClick={start}
        aria-haspopup="dialog"
      >
        {trigger}
      </button>
      <noscript>
        <style>{'[data-launch-open]{display:none!important}'}</style>
        <a className={triggerClass || s.launch} href={path + '.mp4'}>
          {trigger}
        </a>
      </noscript>
      <dialog
        ref={box}
        className={s.film}
        aria-label={label}
        onClose={stop}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div>
          <div className={s.filmBar}>
            <span>{namen[project]} · Projektfilm</span>
            <button type="button" aria-label="Film schließen" onClick={close}>
              <X size={21} aria-hidden />
            </button>
          </div>
          <video
            key={session}
            ref={film}
            playsInline
            controls
            preload="none"
            aria-label="Projektfilm"
            onError={() => {
              if (box.current?.open) setUnavailable(true)
            }}
            hidden={unavailable}
          >
            {captions && <track kind="captions" srcLang="de" label="Deutsch" />}
          </video>
          {unavailable && (
            <p role="status">Der Film ist gerade nicht verfügbar. Sie können das Modell direkt erkunden.</p>
          )}
          <div className={s.follow}>
            <a
              href={explore ? villa : '#simulation'}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                followLink()
                explore?.('aussen', event)
              }}
            >
              Zur Simulation <ArrowUpRight size={17} aria-hidden />
            </a>
            <a href={inquiry} onClick={followLink}>
              Projekt anfragen <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}
