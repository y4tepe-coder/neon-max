'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { createPortal } from 'react-dom'
import { ArrowUpRight, CircleHelp, X, Hand } from 'lucide-react'
import { szenen } from '@/components/raum/szenen'
import { namen, type Projekt } from './typen'
import s from './Beginn.module.css'
import { LumaSpin } from '@/components/ui/luma-spin'

function Vorbereitung() {
  return (
    <p className={s.wait} role="status">
      <LumaSpin /> Simulation wird vorbereitet
    </p>
  )
}
const Bauten = dynamic(() => import('./Bauten'), { ssr: false, loading: Vorbereitung })

// Keep all heavy resources, including the villa iframe, off the static page.
type StartProps = {
  project: Projekt
  selection?: string
  onReturn?: (id: string) => void
  className?: string
  label?: string
}

export default function Beginn({
  project,
  selection,
  onReturn,
  className,
  label = 'Simulation beginnen',
}: StartProps) {
  const [on, setOn] = useState(false)
  const [unit, setUnit] = useState('')
  const lastFlat = useRef('')
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (project === 'villa') return
    const park = project === 'west'
    const params = new URLSearchParams(location.search)
    const id = params.get(park ? 'wohnung' : 'haus')?.toUpperCase()
    if (id && (park ? /^[A-C]\.(0[1-9]|1[0-6])$/.test(id) : /^[AB]$/.test(id))) {
      setUnit(id)
      setOn(true)
    }
  }, [project])
  function leave() {
    setOn(false)
    if (lastFlat.current) onReturn?.(lastFlat.current)
    lastFlat.current = ''
    if (unit) {
      const url = new URL(location.href)
      url.searchParams.delete(project === 'west' ? 'wohnung' : 'haus')
      url.searchParams.delete('raum')
      url.searchParams.delete('ansicht')
      history.replaceState(history.state, '', url)
      setUnit('')
    }
    requestAnimationFrame(() => {
      if (unit && onReturn)
        button.current?.closest('#simulation')?.scrollIntoView({ behavior: 'instant', block: 'center' })
      button.current?.focus({ preventScroll: true })
    })
  }
  return (
    <>
      <button
        type="button"
        ref={button}
        className={className || s.start}
        aria-haspopup="dialog"
        onClick={() => setOn(true)}
      >
        {label} <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden />
      </button>
      {on &&
        createPortal(
          <Simulation leave={leave} project={project} unit={unit || selection || ''} lastFlat={lastFlat} />,
          document.body,
        )}
    </>
  )
}
function Simulation({
  project,
  leave,
  unit,
  lastFlat,
}: {
  project: Projekt
  leave: () => void
  unit: string
  lastFlat: { current: string }
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const escape = useRef<(() => boolean) | null>(null)
  const villa = project === 'villa'
  const [help, setHelp] = useState(false)
  const [live, start] = useState(false)
  useEffect(() => {
    const el = dialog.current!
    const root = document.documentElement
    const restore = root.style.overflow
    root.style.overflow = 'hidden'
    el.showModal()
    start(true)
    return () => {
      el.close()
      root.style.overflow = restore
    }
  }, [])
  function cancel() {
    if (help) {
      setHelp(false)
      return
    }
    if (!escape.current?.()) leave()
  }
  return (
    <dialog
      ref={dialog}
      className={s.modal}
      aria-label={'Simulation · ' + namen[project]}
      data-villa={villa}
      onCancel={(e) => {
        e.preventDefault()
        cancel()
      }}
    >
      <header className={s.bar}>
        <div>
          <strong>{namen[project]}</strong>
        </div>
        <div>
          {!villa && (
            <button
              type="button"
              aria-label="Bedienung erklären"
              aria-pressed={help}
              onClick={() => setHelp((val) => !val)}
            >
              <CircleHelp size={20} />
            </button>
          )}
          <button type="button" aria-label="Simulation schließen" onClick={leave}>
            <X size={22} />
          </button>
        </div>
      </header>
      {!live ? (
        <Vorbereitung />
      ) : villa ? (
        <Villa exit={cancel} />
      ) : (
        <Bauten
          project={project}
          initial={unit}
          lastFlat={lastFlat}
          escapeRef={escape}
          help={help}
          clearHelp={() => setHelp(false)}
          leave={leave}
        />
      )}
    </dialog>
  )
}

function Villa({ exit }: { exit: () => void }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [loaded, done] = useState(false)
  const [embedded, markEmbedded] = useState(false)
  const [failed, fail] = useState(false)
  const [attempt, again] = useState(0)
  const [intro, guide] = useState(true)
  const actions = useRef({ exit })
  actions.current = { exit }
  useEffect(() => {
    if (!intro || !loaded) return
    const hide = window.setTimeout(() => guide(false), 11000)
    return () => window.clearTimeout(hide)
  }, [intro, loaded])
  useEffect(() => {
    const ac = new AbortController()
    const signal = ac.signal
    const el = frame.current
    if (!el) return
    function insets() {
      if (!el) return
      const page = el.contentDocument
      if (!page?.body?.classList.contains('eingebettet')) return
      const css = getComputedStyle(el)
      const left = parseFloat(css.getPropertyValue('--left')) || 0
      const right = parseFloat(css.getPropertyValue('--right')) || 0
      const sheet = page.getElementById('fenster')
      if (sheet) sheet.style.maxWidth = left || right ? 'calc(100% - ' + (left + right + 18) + 'px)' : ''
      for (const [side, size] of [
        ['links', left],
        ['rechts', right],
      ] as const) {
        if (size) page.documentElement.style.setProperty('--' + side, 'calc(' + size + 'px + var(--rand))')
        else page.documentElement.style.removeProperty('--' + side)
      }
    }
    let observer: MutationObserver | null = null
    const timer = window.setTimeout(() => fail(true), 36000)
    function watch() {
      const doc = el?.contentDocument
      if (!doc || !doc.body?.classList.contains('eingebettet') || !doc.querySelector('#inhalt')) {
        fail(true)
        return
      }
      markEmbedded(true)
      insets()
      window.addEventListener('resize', insets, { signal })
      doc.addEventListener(
        'keydown',
        (event) => {
          if (event.key !== 'Tab') guide(false)
          if (
            event.key === 'Escape' &&
            !event.defaultPrevented &&
            !doc.querySelector('dialog[open],#fenster:not([hidden])') &&
            !doc.fullscreenElement
          ) {
            actions.current.exit()
          }
        },
        { signal },
      )
      doc.addEventListener('pointerdown', () => guide(false), { signal, passive: true })
      const ready = () => {
        // The house offers a usable floor plan when WebGL is not available.
        if (doc.querySelector('#grundriss:not([hidden]), #haus .fehler')) {
          clearTimeout(timer)
          done(true)
          fail(false)
          guide(false)
          return
        }
        if (doc.querySelector('#hladen[hidden]') && doc.querySelector('#perspektive')) {
          clearTimeout(timer)
          observer?.disconnect()
          // Only the embedded visit uses our common introductory card.
          const hint = doc.getElementById('hintro')
          if (hint) hint.style.display = 'none'
          done(true)
          fail(false)
          if (
            document.activeElement?.tagName === 'DIALOG' ||
            document.activeElement?.getAttribute('aria-label') === 'Simulation schließen'
          )
            el?.focus({ preventScroll: true })
        }
      }
      observer = new MutationObserver(ready)
      observer.observe(doc.body, {
        subtree: true,
        attributes: true,
        childList: true,
        attributeFilter: ['hidden'],
      })
      ready()
    }
    el.addEventListener('load', watch, { signal })
    if (
      el.contentDocument?.querySelector('body.eingebettet #inhalt') &&
      el.contentDocument.readyState === 'complete'
    )
      watch()
    return () => {
      clearTimeout(timer)
      observer?.disconnect()
      ac.abort()
    }
  }, [attempt])
  return (
    <div className={s.villa}>
      <iframe
        ref={frame}
        key={attempt}
        allowFullScreen
        referrerPolicy="no-referrer"
        title="Villa am Obstgarten in 3D"
        src={szenen.raum.href.replace('/villa#', '/villa?embed=1#')}
      />
      {!embedded && !failed && <Vorbereitung />}
      {embedded && !loaded && !failed && (
        // The embedded viewer provides its own progress bar and status text.
        <div className={s.villaSpin}>
          <LumaSpin />
        </div>
      )}
      {failed && (
        <div role="alert" className={s.notice}>
          <strong>Die Villa braucht länger zum Laden.</strong>
          <button
            type="button"
            onClick={() => {
              fail(false)
              markEmbedded(false)
              done(false)
              guide(true)
              again((n) => n + 1)
            }}
          >
            Erneut laden
          </button>
        </div>
      )}
      {intro && loaded && !failed && (
        <div className={s.guide} role="region" aria-label="Kurze Einweisung">
          <Hand size={23} strokeWidth={1.5} aria-hidden />
          <div>
            <strong>Die Villa erkunden</strong>
            <p className={s.mouse}>
              Ziehen Sie die Maus zum Umsehen. Mit den Pfeiltasten gehen Sie durch das Haus.
            </p>
            <p className={s.touch}>Wischen Sie zum Umsehen. Zum Gehen bewegen Sie den Kreis rechts unten.</p>
          </div>
          <button
            type="button"
            aria-label="Einweisung schließen"
            onClick={() => {
              guide(false)
              frame.current?.focus({ preventScroll: true })
            }}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
