'use client'
import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X, Maximize2 } from 'lucide-react'
import { works, filters, validFilter } from '@/components/studio/collection'
import Photo from '@/components/studio/Photo'
import NearPhoto from '@/components/studio/NearPhoto'
import s from './Gallery.module.css'

function selection(project: string | undefined | null, image: string | undefined | null) {
  const work = works.find((w) => w.key === image)
  const filter = validFilter(project)
  return { filter: work && work.project !== filter ? '' : filter, key: work?.key ?? '' }
}

export default function Gallery({ project, image }: { project?: string; image?: string }) {
  const [view, set] = useState(() => selection(project, image))
  const { filter, key } = view
  const list = works.filter((w) => !filter || filter === w.project)
  const i = list.findIndex((w) => w.key === key)
  const current = list[i]
  const dlg = useRef<HTMLDialogElement>(null)
  const touch = useRef<number[]>([])
  const source = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const check = () => {
      const params = new URLSearchParams(location.search)
      set(selection(params.get('projekt'), params.get('bild')))
    }
    window.addEventListener('popstate', check)
    return () => window.removeEventListener('popstate', check)
  }, [])
  useEffect(() => {
    const el = dlg.current
    if (!el) return
    if (key && !el.open) el.showModal()
    else if (!key && el.open) el.close()
  }, [key])

  function display(project: string, image: string, add = false) {
    const query = new URLSearchParams()
    if (project) query.set('projekt', project)
    if (image) query.set('bild', image)
    const url = location.pathname + (query.toString() ? '?' + query.toString() : '')
    if (add) history.pushState({ neonImage: true }, '', url)
    else history.replaceState({ neonImage: !!image && !!history.state?.neonImage }, '', url)
    set(selection(project, image))
  }
  function changeFilter(f: string) {
    source.current = null
    display(f, '')
  }
  function choose(slug: string, add = false) {
    display(filter, slug, add)
  }
  function close() {
    if (history.state?.neonImage) history.back()
    else display(filter, '')
  }
  function step(delta: number) {
    choose(list[(i + delta + list.length) % list.length].key)
  }
  const many = list.length > 1
  return (
    <div className={s.gallery}>
      <section aria-labelledby="bilder" className={s.page}>
        <div className={s.header}>
          <div>
            <p>3D-Renderings</p>
            <h1 id="bilder">
              Galerie<span>.</span>
            </h1>
          </div>
          <div className={s.filters} role="group" aria-label="Projekt auswählen">
            {filters.map(([f, label]) => (
              <button key={f} aria-pressed={f === filter} onClick={() => changeFilter(f)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className={s.grid}>
          {list.map((entry, j) => (
            <button
              type="button"
              key={entry.key}
              className={s.card}
              aria-haspopup="dialog"
              onClick={(e) => {
                source.current = e.currentTarget
                choose(entry.key, true)
              }}
            >
              <div>
                <NearPhoto
                  optimized
                  distance={125}
                  name={entry.key}
                  alt={entry.detail}
                  eager={j < 2 && !current}
                  sizes="(max-width:680px) 92vw, 45vw"
                />
                <span>
                  <Maximize2 aria-hidden size={19} />
                </span>
              </div>
              <div>
                {entry.title}
                <small>{entry.type}</small>
              </div>
            </button>
          ))}
        </div>
        <a href="/kontakt?thema=3d" className={s.link}>
          Visualisierung anfragen <ArrowUpRight aria-hidden />
        </a>
      </section>
      <dialog
        ref={dlg}
        aria-label="Bildansicht"
        className={s.light}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClose={() => source.current?.focus({ preventScroll: true })}
        onKeyDown={(e) => {
          if (!many || e.target instanceof HTMLInputElement) return
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <div className={s.top}>
          <span aria-live="polite">
            {i + 1} / {list.length} &nbsp; · &nbsp; 3D-Rendering
          </span>
          <button aria-label="Bildansicht schließen" onClick={close}>
            <X size={23} />
          </button>
        </div>
        {current && (
          <>
            <div
              className={s.canvas}
              onTouchStart={(e) => {
                touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : []
              }}
              onTouchEnd={(e) => {
                if (!many || e.changedTouches.length !== 1 || !touch.current.length) return
                const dx = touch.current[0] - e.changedTouches[0].clientX
                if (
                  Math.abs(dx) > 52 &&
                  Math.abs(dx) > 1.4 * Math.abs(touch.current[1] - e.changedTouches[0].clientY)
                )
                  step(dx > 0 ? 1 : -1)
              }}
              onClick={(e) => {
                if (e.target === e.currentTarget) close()
              }}
            >
              <Photo
                key={key}
                name={key}
                alt={current.detail}
                eager
                sizes="(min-aspect-ratio: 5/4) 130vh, 94vw"
              />
            </div>
            <div className={s.title}>
              <div aria-live="polite">
                <h2>{current.title}</h2>
                <p>{current.detail}</p>
                {current.link && (
                  <a href={current.link}>
                    {current.room ? 'In 3D betreten' : 'Projekt öffnen'}{' '}
                    <ArrowUpRight size={15} aria-hidden />
                  </a>
                )}
              </div>
              {many && (
                <div className={s.switches}>
                  <button aria-label="Vorheriges Bild" onClick={() => step(-1)}>
                    <ArrowLeft />
                  </button>
                  <button aria-label="Nächstes Bild" onClick={() => step(1)}>
                    <ArrowRight />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </div>
  )
}
