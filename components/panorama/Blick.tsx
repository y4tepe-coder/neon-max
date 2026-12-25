'use client'
import { useState, useEffect, useRef } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Hand,
  LoaderCircle,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react'
import type { Modell } from '@/components/rundgang/typen'
import { limit, makeSurface, distance, type Aim, type Surface } from './winkel'
import s from './Tour.module.css'

type Station = [file: string, label: string, yaw: number, pitch: number, zoom?: number]
const views: Record<Modell, Station[]> = {
  west: [
    ['innen', 'Wohnraum', -8, -9],
    ['kueche', 'Küche', -4, -10],
    ['zimmer', 'Schlafen', 14, -19, 0.905],
    ['aussicht', 'Loggia', 2, -7],
    ['weg2', 'Garten', 3, 13],
    ['garage', 'Tiefgarage', -4, -3],
  ],
  doppel: [
    ['drinnen', 'Wohnraum', -9, -10],
    ['kueche', 'Küche', 0, -10],
    ['schlafen', 'Schlafen', 11, -16, 0.927],
    ['licht', 'Terrasse', -5, -8],
    ['terrasse', 'Garten', -1, 4],
  ],
}
const initial = (station: Station): Aim => ({
  yaw: (station[2] * Math.PI) / 180,
  pitch: (station[3] * Math.PI) / 180,
  zoom: station[4] ?? 1,
})
type Command = 'left' | 'right' | 'up' | 'down' | 'plus' | 'minus' | 'reset'
const keyMap: Record<string, Command> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
  a: 'left',
  d: 'right',
  w: 'up',
  s: 'down',
  Home: 'reset',
  '+': 'plus',
  '=': 'plus',
  '-': 'minus',
}
export default function Blick({ project }: { project: Modell }) {
  const stations = views[project]
  const [index, choose] = useState(0)
  const station = stations[index]
  const [status, set] = useState<'loading' | 'ready' | 'error'>('loading')
  const [hint, explain] = useState(true)
  const [attempt, again] = useState(0)
  const scene = useRef<HTMLDivElement>(null)
  const surface = useRef<Surface>()
  const aim = useRef(initial(station))
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const lastImage = useRef<HTMLImageElement>()
  const gestures = useRef(new Map<number, { x: number; y: number }>())
  const command = useRef<(name: Command) => void>()
  const current = useRef(station)
  const source = project === 'west' ? 'west' : 'rem'

  useEffect(() => {
    const node = scene.current!
    let disposed = false,
      frame = 0,
      timer = 0
    const points = gestures.current
    const redraw = (fast = false) => {
      if (!disposed) surface.current?.draw(aim.current, fast)
    }
    const refresh = () => redraw()
    const fallback = () => {
      if (disposed) return
      try {
        surface.current?.close()
        surface.current = makeSurface(node, () => set('error'), true)
        if (lastImage.current) {
          surface.current.change(lastImage.current)
          refresh()
        }
      } catch {
        set('error')
      }
    }
    try {
      surface.current = makeSurface(node, fallback)
    } catch {
      fallback()
    }
    function paint() {
      explain(false)
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          redraw(true)
        })
      window.clearTimeout(timer)
      timer = window.setTimeout(refresh, 128)
    }
    function look(x: number, y: number, scale = 1) {
      const a = aim.current
      a.yaw = (a.yaw + x) % (Math.PI * 2)
      a.pitch = limit(a.pitch + y, -1.49, 1.49)
      a.zoom = limit(a.zoom * scale, 0.82, 2.2)
      paint()
    }
    command.current = (name) => {
      if (name === 'reset') {
        aim.current = initial(current.current)
        paint()
        return
      }
      const step = 0.16 / aim.current.zoom
      look(
        name === 'left' ? -step : name === 'right' ? step : 0,
        name === 'up' ? step : name === 'down' ? -step : 0,
        name === 'plus' ? 1.18 : name === 'minus' ? 1 / 1.18 : 1,
      )
    }
    function keyboard(e: KeyboardEvent) {
      if (e.ctrlKey || e.altKey || e.metaKey || !(e.key in keyMap)) return
      e.preventDefault()
      command.current?.(keyMap[e.key])
    }
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.metaKey) return
      e.preventDefault()
      look(0, 0, Math.exp(-limit(e.deltaY * (e.deltaMode === 1 ? 13 : 1), -110, 110) * 0.0017))
    }
    function separation() {
      if (points.size !== 2) return 0
      const [a, b] = Array.from(points.values())
      return Math.hypot(a.x - b.x, a.y - b.y)
    }
    function begin(e: PointerEvent) {
      if (e.button !== 0 || points.size >= 2) return
      node.setPointerCapture(e.pointerId)
      node.focus({ preventScroll: true })
      points.set(e.pointerId, { x: e.clientX, y: e.clientY })
    }
    function move(e: PointerEvent) {
      const p = points.get(e.pointerId)
      if (!p) return
      const d = separation()
      const f = distance(node.clientWidth, node.clientHeight, aim.current.zoom)
      const dx = (p.x - e.clientX) / f,
        dy = (e.clientY - p.y) / f
      p.x = e.clientX
      p.y = e.clientY
      if (d > 1) look(0, 0, separation() / d)
      else look(dx, dy)
    }
    function finish(e: PointerEvent) {
      points.delete(e.pointerId)
    }
    node.addEventListener('pointerdown', begin)
    node.addEventListener('pointermove', move)
    node.addEventListener('lostpointercapture', finish)
    node.addEventListener('pointerup', finish)
    node.addEventListener('pointercancel', finish)
    node.addEventListener('wheel', wheel, { passive: false })
    node.addEventListener('keydown', keyboard)
    const resize = new ResizeObserver(refresh)
    resize.observe(node)
    node.focus({ preventScroll: true })
    return () => {
      disposed = true
      points.clear()
      node.removeEventListener('pointerdown', begin)
      node.removeEventListener('pointermove', move)
      node.removeEventListener('lostpointercapture', finish)
      node.removeEventListener('pointerup', finish)
      node.removeEventListener('pointercancel', finish)
      node.removeEventListener('wheel', wheel)
      node.removeEventListener('keydown', keyboard)
      resize.disconnect()
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      command.current = undefined
      lastImage.current = undefined
      surface.current?.close()
      surface.current = undefined
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    const host = scene.current!
    current.current = station
    set('loading')
    const load = new Image()
    const shortSide = Math.min(host.clientWidth, host.clientHeight)
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    let large = !!surface.current?.high && shortSide >= 625 && !connection?.saveData
    const file = '/raeume/blick/' + source + '-' + station[0] + '-'
    const pause = window.setTimeout(() => {
      if (!cancelled) set('error')
    }, 24000)
    function retry() {
      if (cancelled) return
      if (large) {
        large = false
        load.src = file + '2880.webp'
        return
      }
      clearTimeout(pause)
      set('error')
    }
    load.decoding = 'async'
    load.onerror = retry
    load.onload = () => {
      if (cancelled) return
      try {
        if (!surface.current) throw Error('Canvas')
        surface.current.change(load)
        aim.current = initial(station)
        surface.current.draw(aim.current)
        lastImage.current = load
        clearTimeout(pause)
        set('ready')
      } catch {
        retry()
      }
    }
    load.src = file + (large ? '5760' : '2880') + '.webp'
    return () => {
      cancelled = true
      clearTimeout(pause)
      load.onload = null
      load.onerror = null
      if (!load.complete) load.removeAttribute('src')
    }
  }, [station, source, attempt])
  useEffect(() => {
    const tab = buttons.current[index]
    if (!tab || !tab.parentElement) return
    const tray = tab.parentElement
    tray.scroll({
      left: tab.offsetLeft - (tray.clientWidth - tab.offsetWidth) / 2,
      behavior: 'instant' as ScrollBehavior,
    })
  }, [index])
  const change = (v: number) => {
    if (v === index) return
    explain(false)
    choose((v + stations.length) % stations.length)
  }
  return (
    <>
      <div
        tabIndex={0}
        role="img"
        aria-label={'360°-Ansicht · ' + station[1] + '. Zum Umsehen ziehen oder Pfeiltasten drücken.'}
        ref={scene}
        className={s.scene}
        data-status={status}
      />
      {status === 'loading' && (
        <span role="status" className={s.wait}>
          <LoaderCircle size={20} aria-hidden /> Panorama wird geladen
        </span>
      )}
      {status === 'error' && (
        <div className={s.error} role="status">
          Diese Ansicht ist gerade nicht verfügbar.
          <button type="button" onClick={() => again((v) => v + 1)}>
            Erneut laden
          </button>
          <a href={'/galerie?projekt=' + project}>Bilder ansehen</a>
        </div>
      )}
      {status === 'ready' && (
        <div className={s.lens}>
          <button type="button" aria-label="Vergrößern" onClick={() => command.current?.('plus')}>
            <Plus aria-hidden size={19} />
          </button>
          <button type="button" aria-label="Verkleinern" onClick={() => command.current?.('minus')}>
            <Minus aria-hidden size={19} />
          </button>
          <button type="button" aria-label="Blick zurücksetzen" onClick={() => command.current?.('reset')}>
            <RotateCcw aria-hidden size={17} />
          </button>
        </div>
      )}
      <div className={s.controls}>
        {hint && status === 'ready' && (
          <p className={s.hint}>
            <Hand aria-hidden size={18} /> Zum Umsehen ziehen
          </p>
        )}
        <div className={s.row}>
          <button
            type="button"
            className={s.arrow}
            aria-label="Vorheriges Panorama"
            onClick={() => change(index - 1)}
          >
            <ChevronLeft aria-hidden />
          </button>
          <label className={s.station}>
            <small aria-hidden>
              {index + 1} / {stations.length}
            </small>
            <strong aria-hidden>{station[1]}</strong>
            <ChevronDown size={17} aria-hidden />
            <select
              value={index}
              aria-label="Standort wählen"
              onChange={(e) => change(Number(e.target.value))}
            >
              {stations.map(([key, title], i) => (
                <option key={key} value={i}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <div className={s.stops} role="group" aria-label="Standort wählen">
            {stations.map(([file, label], i) => (
              <button
                key={file}
                ref={(el) => {
                  buttons.current[i] = el
                }}
                type="button"
                aria-pressed={i === index}
                onClick={() => change(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={s.arrow}
            aria-label="Nächstes Panorama"
            onClick={() => change(index + 1)}
          >
            <ChevronRight aria-hidden />
          </button>
        </div>
        <span className="sr-only" aria-live="polite">
          {station[1]} · {index + 1} von {stations.length}
        </span>
      </div>
    </>
  )
}
