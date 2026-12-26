'use client'

import { LumaSpin } from '@/components/ui/luma-spin'

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CarFront,
  ChevronRight,
  Compass,
  DoorOpen,
  Download,
  House,
  Map as PlanIcon,
  LayoutGrid,
  ListFilter,
  Minus,
  Plus,
  Rotate3d,
  Sun,
  Trees,
  X,
} from 'lucide-react'
import lots from '@/app/westpark/units.json'
import plans from '@/app/westpark/floor.json'
import halves from '@/app/doppelhaus/floor.json'
import Grundriss, { keepLabelsClear } from './Grundriss'
import { Auswahl, Einheit, Vergleich, fits, reset, type Filter } from './Auswahl'
import { Gehen, Hinweise, Uhr } from './Bedienung'
import {
  status,
  etage,
  namen,
  type Blick,
  type Garten,
  type Modell,
  type Plan,
  type Position,
  type Steuerung,
  type Wohnung,
} from './typen'
import s from './Bauten.module.css'

const flats = lots.lots as Wohnung[]
const floors = plans as Plan[]
const both = halves as Plan[]
// URLs can use the German room label, its ASCII spelling or the original camera key.
const roomKey = (name: string) =>
  name.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
const buildings = ['A', 'B', 'C']
const available = flats.filter((q) => q.state === 0)
const label = (u: Wohnung) => u.id + ' · ' + u.rooms + ' Zimmer · ' + u.area + ' m² · ' + status[u.state]
const entries = flats.map((u) => ({ id: u.id, text: u.id, title: label(u), state: String(u.state) }))
const houses = buildings.map((id) => {
  const text = id + ' · ' + available.filter((q) => q.id[0] === id).length + ' frei'
  return { id, text, title: 'Haus ' + text, state: 'building' }
})
const ends = halves.map(({ lot }) => ({
  id: lot.id,
  text: 'Haus ' + lot.id,
  title: 'Haus ' + lot.id + ' betreten',
  state: 'building',
}))
const first: Blick = {
  mode: 'orbit',
  spot: 'overview',
  id: null,
  inside: false,
  day: 16.25,
  room: null,
  level: 0,
  house: 'A',
}
const locations: Record<string, string> = {
  overview: 'Überblick',
  garden: 'Garten',
  lobby: 'Hauseingang',
  street: 'Straßenseite',
  carport: 'Carport',
  ramp: 'Einfahrt',
  garage: 'Tiefgarage',
}
type Page = 'list' | 'item' | 'compare' | 'rooms' | 'plan' | 'time' | 'outside' | 'garage' | null
type Props = {
  project: Modell
  initial: string
  lastFlat: MutableRefObject<string>
  escapeRef: MutableRefObject<(() => boolean) | null>
  help: boolean
  clearHelp: () => void
  leave: () => void
}
let loading: Promise<Garten> | null = null
function engine(): Promise<Garten> {
  if (window.NeonGarten) return Promise.resolve(window.NeonGarten)
  if (loading) return loading
  loading = new Promise<Garten>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = '/raeume/raum.js'
    script.async = true
    const failed = () => {
      script.remove()
      loading = null
      reject(Object.assign(new Error('Modul fehlt'), { name: 'AssetError' }))
    }
    script.onload = () => (window.NeonGarten ? resolve(window.NeonGarten) : failed())
    script.onerror = failed
    document.head.appendChild(script)
  })
  return loading
}

export default function Bauten({ project, initial, lastFlat, escapeRef, help, clearHelp, leave }: Props) {
  const park = project === 'west'
  const canvas = useRef<HTMLCanvasElement>(null)
  const panel = useRef<HTMLElement>(null)
  const keyboard = useRef(false)
  const tooltip = useRef<HTMLDivElement>(null)
  const markers = useRef(new Map<string, HTMLButtonElement>())
  const position = useRef<Position>()
  const compass = useRef<SVGGElement>(null)
  const [viewer, ready] = useState<Steuerung>()
  const [loading, setProgress] = useState(0.07)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState('')
  const [alternative, setAlternative] = useState(false)
  const [notice, note] = useState('')
  const [attempt, reload] = useState(0)
  const [view, change] = useState<Blick>(first)
  const [page, show] = useState<Page>(null)
  const [intro, instruct] = useState(!initial)
  const [filter, update] = useState<Filter>(reset)
  const [saved, saveList] = useState<Wohnung[]>([])
  const [level, floor] = useState(0)
  const [furnished, setFurnished] = useState(false)
  const [reverse, turn] = useState(false)
  const at = useRef(0)
  const flat = flats.find((u) => u.id === (view.room || view.id))
  // Keep the most recent unit when the visitor steps back outside or returns to the project site.
  useEffect(() => {
    if (park && flat) lastFlat.current = flat.id
  }, [lastFlat, park, flat])
  const walking = view.mode === 'walk'
  const indoors = park ? !!view.room : walking && (view.inside || /^[AB]-/.test(view.spot))
  const plan = park ? floors[flat?.bay ?? 0] : both[view.house === 'A' ? 0 : 1]
  const floorNo = park ? (flat?.floor ?? 0) : level
  const insideName = park ? view.room : 'Haus ' + view.house
  const choices = useMemo(() => flats.filter((u) => fits(u, filter)), [filter])
  const rows = page === 'list' ? entries : park ? houses : ends
  useEffect(() => {
    if (!park && walking) floor(view.level)
  }, [park, walking, view.level])
  const activeSpot = plan.spots.find((q) => q.key === view.spot)
  const showPins = page === 'list' || (!page && view.spot === 'overview')
  const pane = page && page !== 'time'
  const hideGuide = () => {
    instruct(false)
    clearHelp()
  }
  const focus = () => requestAnimationFrame(() => canvas.current?.focus({ preventScroll: true }))
  const writePosition = useCallback((pos?: Position) => {
    const element = compass.current
    if (!pos || !element) return
    const { x, z, heading } = pos
    keepLabelsClear(element, x, pos.floor === at.current ? z : Infinity)
    element.setAttribute('visibility', pos.floor === at.current ? 'visible' : 'hidden')
    element.setAttribute('transform', 'translate(' + x + ' ' + z + ') rotate(' + heading + ')')
  }, [])
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => note(''), 3400)
    return () => clearTimeout(t)
  }, [notice])
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const controller = new AbortController()
    const signal = controller.signal
    let api: Steuerung | undefined
    function lose() {
      // Das Freigeben eines unvollständigen Modells löst ebenfalls contextlost aus.
      if (!signal.aborted)
        setFailed(
          (reason) => reason || 'Die Grafikausgabe wurde unterbrochen. Starten Sie die Ansicht erneut.',
        )
    }
    el.addEventListener('webglcontextlost', lose, { signal })
    const timer = setTimeout(() => {
      if (!signal.aborted && !api)
        setFailed(
          'Das Laden dauert ungewöhnlich lange. Prüfen Sie die Verbindung und versuchen Sie es erneut.',
        )
    }, 40000)
    async function start() {
      const { open } = await engine()
      if (!el || signal.aborted) return
      const handle = await open(el, project, {
        signal,
        report: (_, part) => {
          if (!signal.aborted) setProgress(part)
        },
        change: (v) => {
          if (!signal.aborted) change(v)
        },
        select: (id) => {
          if (!signal.aborted) {
            instruct(false)
            show(id ? 'item' : null)
          }
        },
        busy: setBusy,
        error: note,
        complete: () => {
          if (!signal.aborted) setProgress(1)
        },
        position: (p) => {
          position.current = p
          writePosition(p)
        },
        pins: (points) => {
          const active = new Set<string>()
          for (const [id, x, y] of points) {
            const tag = markers.current.get(id)
            if (!tag) continue
            if (tag.hidden) tag.hidden = false
            tag.style.transform =
              'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0) translate(-50%,-50%)'
            active.add(id)
          }
          markers.current.forEach((node, k) => {
            if (!node.hidden && !active.has(k)) node.hidden = true
          })
        },
        hover: (id, x, y) => {
          const tag = tooltip.current
          if (!tag) return
          tag.hidden = !id
          if (!id) return
          const unit = flats.find((u) => u.id === id)
          const value = unit ? label(unit) : 'Haus ' + id + ' betreten'
          if (tag.textContent !== value) tag.textContent = value
          tag.style.transform =
            'translate(' +
            Math.max(8, Math.min(x + 16, window.innerWidth - tag.offsetWidth - 10)) +
            'px,' +
            Math.max(8, y - 56) +
            'px)'
        },
      })
      if (signal.aborted) {
        handle.close()
        return
      }
      clearTimeout(timer)
      api = handle
      setFailed('')
      ready(handle)
      if (initial) {
        const params = new URLSearchParams(location.search)
        const roomParam = params.get('raum')?.trim().toLowerCase()
        const requested = !park && roomParam === 'schlafen' ? 'sleep' : roomParam
        const showFloor = params.get('ansicht') === 'grundriss'
        const apartment = flats.find((u) => u.id === initial)
        const plan = park ? floors[apartment?.bay ?? 0] : both[initial === 'A' ? 0 : 1]
        const match =
          requested &&
          plan.spots.find(({ name, key }) =>
            [roomKey(name), park ? key : key.slice(2)].includes(roomKey(requested)),
          )
        if (match || !park || showFloor) {
          const key = match ? (park ? match.key : match.key.slice(2)) : 'live'
          const entered = await handle.enter(initial, key)
          if (signal.aborted) return
          if (!entered && park) handle.choose(initial)
          else if (showFloor) {
            floor(match ? match.floor : 0)
            setFurnished(true)
            show('plan')
          }
        } else handle.choose(initial)
      }
      el.focus({ preventScroll: true })
    }
    start().catch((error: unknown) => {
      if (signal.aborted) return
      clearTimeout(timer)
      el.removeEventListener('webglcontextlost', lose)
      if (error instanceof Error && error.name === 'AssetError') {
        setFailed(
          'Das 3D-Modell konnte nicht geladen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
        )
        return
      }
      setAlternative(!!document.querySelector('[data-open-tour]'))
      setFailed(
        'Für das begehbare Modell braucht Ihr Browser WebGL 2. Die 360°-Tour funktioniert auch ohne diese Grafikfunktion.',
      )
    })
    return () => {
      clearTimeout(timer)
      controller.abort()
      api?.close()
    }
  }, [attempt, initial, park, project, writePosition])
  useEffect(() => {
    if (!viewer) return
    viewer.labels(page === 'list' ? choices.map((u) => u.id) : null, showPins)
  }, [viewer, page, choices, showPins])
  useEffect(() => {
    if (!viewer) return
    const sheet = panel.current
    if (!pane || !sheet) {
      viewer.region()
      return
    }
    const measure = () => {
      if (!canvas.current) return
      const box = sheet.getBoundingClientRect()
      const mobile = sheet.offsetWidth >= canvas.current.clientWidth * 0.77
      viewer.region(mobile ? 0 : box.width + 18, mobile ? box.height + 10 : 0)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(sheet)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [viewer, pane, page, view.id])
  useEffect(() => {
    if (!viewer || !keyboard.current || !page) return
    const target =
      page === 'time'
        ? canvas.current?.parentElement?.querySelector<HTMLInputElement>('#tageszeit')
        : panel.current?.querySelector('h2')
    target?.focus({ preventScroll: true })
  }, [viewer, page, view.id])
  useEffect(() => {
    at.current = floorNo
    if (page === 'plan') writePosition(position.current)
  }, [page, floorNo, writePosition])
  useEffect(() => {
    viewer?.pause(help)
    if (help) instruct(false)
    return () => viewer?.pause(false)
  }, [viewer, help])
  function dismiss() {
    hideGuide()
    if ((page === 'plan' || page === 'time' || page === 'garage') && park && !view.room && flat) {
      show('item')
      if (keyboard.current) return
    } else {
      if (page === 'item') viewer?.choose(null, false)
      show(null)
    }
    focus()
  }
  useEffect(() => {
    escapeRef.current = () => {
      if (page) {
        dismiss()
        return true
      }
      if (indoors) {
        viewer?.exit()
        focus()
        return true
      }
      return false
    }
    return () => {
      escapeRef.current = null
    }
  })
  function setPage(next: Page) {
    hideGuide()
    if (next === page) {
      dismiss()
      return
    }
    if (next === 'list') {
      if (filter.building) viewer?.house(filter.building, reverse)
      else if (walking || view.spot !== 'overview' || view.id) viewer?.reset()
    }
    if (next === 'plan' || next === 'rooms') floor(view.level || 0)
    show(next)
  }
  function buildingsFilter(next: Filter) {
    if (next.building !== filter.building) {
      turn(false)
      if (next.building) viewer?.house(next.building)
      else viewer?.reset()
    }
    update(next)
  }
  function pin(id: string) {
    if (busy) return
    hideGuide()
    if (!park) return goIn(id)
    if (id.length > 1) return viewer?.choose(id)
    turn(false)
    update({ ...reset, building: id })
    viewer?.house(id)
    show('list')
  }
  function save(id: string) {
    const u = flats.find((q) => q.id === id)
    if (!u) return
    if (saved.includes(u)) {
      if (saved.length === 1 && page === 'compare') show('list')
      saveList(saved.filter((v) => v !== u))
    } else if (saved.length < 2) {
      saveList([...saved, u])
    } else note('Zwei Wohnungen sind schon gemerkt. Entfernen Sie zuerst eine im Vergleich.')
  }
  function back() {
    if (view.id) viewer?.choose(null, false)
    if (filter.building) viewer?.house(filter.building, reverse)
    else viewer?.reset()
    show('list')
  }
  function go(spot: string) {
    if (busy) return
    hideGuide()
    show(null)
    viewer?.go(spot)
    focus()
  }
  async function goIn(id: string, key?: string) {
    if (busy || !viewer) return
    hideGuide()
    show(null)
    const ok = await viewer.enter(id, key)
    if (ok === false && park) show('item')
    else focus()
  }
  function jump(key: string) {
    if (park && flat && !view.room) void goIn(flat.id, key)
    else go(key)
  }
  function out() {
    show(null)
    hideGuide()
    viewer?.exit()
    focus()
  }
  function switchToTour() {
    leave()
    requestAnimationFrame(() => {
      const trigger = document.querySelector<HTMLButtonElement>('[data-open-tour]')
      trigger?.scrollIntoView({ block: 'center', behavior: 'instant' })
      trigger?.click()
    })
  }
  function renew() {
    setAlternative(false)
    setFailed('')
    setProgress(0.05)
    ready(undefined)
    setBusy(false)
    show(null)
    change(first)
    instruct(!initial)
    reload((n) => n + 1)
  }
  const title =
    page === 'item'
      ? 'Wohnung ' + view.id
      : page === 'list'
        ? 'Wohnungen'
        : page === 'compare'
          ? 'Vergleich'
          : page === 'plan'
            ? 'Grundriss'
            : page === 'rooms'
              ? park
                ? 'Räume'
                : 'Haus ' + view.house
              : page === 'garage'
                ? 'Tiefgarage'
                : 'Außenbereich'
  const sub = indoors
    ? insideName + (activeSpot ? ' · ' + activeSpot.name : '')
    : flat && park
      ? 'Wohnung ' + flat.id
      : locations[view.spot] || 'Haus ' + view.house
  const selection = { saved, save, choose: pin, compare: () => show('compare') }
  const spots = park ? plan.spots : plan.spots.filter((k) => k.floor === level)
  const area =
    page === 'garage'
      ? [
          ['ramp', 'Einfahrt'],
          ['garage', 'Stellplätze'],
        ]
      : park
        ? [
            ['overview', 'Überblick'],
            ['garden', 'Garten'],
            ['lobby', 'Hauseingang'],
          ]
        : [
            ['overview', 'Überblick'],
            ['garden', 'Garten'],
            ['street', 'Straßenseite'],
            ['carport', 'Carport'],
          ]
  function tool(icon: ReactNode, name: string, cmd: () => void, active = false, accent = false) {
    return (
      <button type="button" className={s.tool} onClick={cmd} data-active={active} data-accent={accent}>
        {icon}
        <span>{name}</span>
      </button>
    )
  }
  return (
    <div
      className={s.wrap}
      data-pane={!!pane}
      data-walk={walking}
      onKeyDownCapture={() => {
        keyboard.current = true
      }}
      onPointerDownCapture={() => {
        keyboard.current = false
      }}
    >
      <canvas
        key={attempt}
        ref={canvas}
        className={s.stage}
        tabIndex={0}
        aria-label={namen[project] + ' · ' + sub + '. Ansicht ziehen oder mit den Pfeiltasten bewegen.'}
        onPointerDown={() => {
          hideGuide()
          if (page === 'time') show(park && flat && !view.room ? 'item' : null)
        }}
        onWheel={() => instruct(false)}
        onKeyDown={() => instruct(false)}
      />
      <div ref={tooltip} className={s.tooltip} hidden aria-hidden />
      {failed ? (
        <div className={s.fail} role="alert">
          <h2>Simulation unterbrochen</h2>
          <p>{failed}</p>
          {alternative && (
            <button type="button" className={s.action} onClick={switchToTour}>
              360°-Tour öffnen <Rotate3d size={18} aria-hidden />
            </button>
          )}
          <div className={s.recover}>
            <button type="button" onClick={renew} className={alternative ? undefined : s.action}>
              Erneut versuchen
            </button>
            <button type="button" onClick={leave}>
              Zurück zum Projekt
            </button>
          </div>
        </div>
      ) : !viewer ? (
        <div className={s.progress} role="status">
          <LumaSpin />
          <div>
            <span>{namen[project]}</span>
            <span aria-hidden>{Math.round(loading * 100)} %</span>
          </div>
          <progress max={1} value={loading} aria-label="3D-Ansicht laden" />
        </div>
      ) : (
        <>
          <div
            className={s.pinfield}
            role="group"
            data-all={view.spot === 'overview'}
            aria-label="Auswahl am Gebäude"
          >
            {rows.map((m) => (
              <button
                hidden
                key={m.id}
                type="button"
                ref={(el) => {
                  if (el) markers.current.set(m.id, el)
                  else markers.current.delete(m.id)
                }}
                data-state={m.state}
                data-id={m.id}
                aria-label={m.title}
                title={m.title}
                onClick={() => pin(m.id)}
              >
                <span>{m.text}</span>
                {m.state === 'building' && <ChevronRight size={14} aria-hidden />}
              </button>
            ))}
          </div>
          {walking && !pane && !help && <Gehen engine={viewer} />}
          {!pane && !help && (
            <div className={s.zoom}>
              <button
                type="button"
                title="Vergrößern"
                aria-label="Vergrößern"
                onClick={() => viewer.zoom(-0.167)}
              >
                <Plus size={18} />
              </button>
              <button
                type="button"
                title="Verkleinern"
                aria-label="Verkleinern"
                onClick={() => viewer.zoom(0.167)}
              >
                <Minus size={18} />
              </button>
            </div>
          )}
          {pane && (
            <aside
              ref={panel}
              className={s.sheet}
              data-page={page}
              aria-label={title}
              key={page + (page === 'item' ? view.id || '' : '')}
            >
              <div className={s.head}>
                <h2 tabIndex={-1}>{title}</h2>
                {page === 'plan' && (
                  <button
                    className={s.planMode}
                    type="button"
                    aria-pressed={furnished}
                    aria-label="3D-Grundriss"
                    title={furnished ? 'Zur Grundrisszeichnung' : 'Möblierten 3D-Grundriss zeigen'}
                    onClick={() => setFurnished(!furnished)}
                  >
                    3D
                  </button>
                )}
                {page === 'plan' && park && flat && (
                  <a
                    className={s.pdf}
                    href={'/raeume/grundriss/Westpark-' + flat.id + '.pdf'}
                    download
                    aria-label={'Grundriss ' + flat.id + ' als PDF herunterladen'}
                  >
                    <Download size={15} aria-hidden />
                    PDF
                  </a>
                )}
                <button type="button" aria-label={title + ' schließen'} onClick={dismiss}>
                  <X size={20} />
                </button>
              </div>
              {page === 'list' && (
                <Auswahl
                  {...selection}
                  items={choices}
                  filter={filter}
                  change={buildingsFilter}
                  rotate={() => {
                    turn(!reverse)
                    viewer.house(filter.building, !reverse)
                    show('list')
                  }}
                />
              )}
              {page === 'compare' && <Vergleich plans={floors} {...selection} back={back} />}
              {page === 'item' && flat && (
                <Einheit
                  key={flat.id}
                  u={flat}
                  plan={plan}
                  {...selection}
                  back={back}
                  enter={() => goIn(flat.id)}
                  openPlan={() => setPage('plan')}
                />
              )}
              {(page === 'rooms' || page === 'plan') && (
                <>
                  {!park ? (
                    <div className={s.segment} role="group" aria-label="Ebene">
                      {['Erdgeschoss', 'Obergeschoss'].map((n, i) => (
                        <button type="button" key={n} aria-pressed={level === i} onClick={() => floor(i)}>
                          {n}
                        </button>
                      ))}
                    </div>
                  ) : (
                    flat && (
                      <p className={s.sub}>
                        {flat.id} · {etage(flat.floor)} · {flat.rooms} Zimmer · {flat.area} m²
                      </p>
                    )
                  )}
                  {page === 'plan' ? (
                    <>
                      <div className={s.map} data-duplex={!park}>
                        <Grundriss
                          plan={plan}
                          unit={flat}
                          level={park ? 0 : level}
                          current={indoors ? view.spot : ''}
                          marker={indoors ? compass : undefined}
                          navigate={jump}
                          furnished={furnished}
                          fallback={() => {
                            setFurnished(false)
                            note(
                              'Die 3D-Ansicht konnte nicht geladen werden. Die Zeichnung bleibt bedienbar.',
                            )
                          }}
                        />
                      </div>
                      <p className={s.legend}>Raum antippen, um ihn zu betreten.</p>
                      {!indoors && flat && (
                        <button type="button" className={s.action} onClick={() => goIn(flat.id)}>
                          Wohnung betreten <ArrowRight size={17} aria-hidden />
                        </button>
                      )}
                    </>
                  ) : (
                    <div className={s.roomList}>
                      {spots.map(({ key, name }) => (
                        <button
                          key={key}
                          type="button"
                          data-room={key}
                          onClick={() => jump(key)}
                          aria-pressed={key === view.spot}
                        >
                          {name}
                          <ArrowRight size={16} aria-hidden />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
              {(page === 'outside' || page === 'garage') && (
                <div className={s.roomList}>
                  {area.map(([key, name]) => (
                    <button key={key} type="button" aria-pressed={view.spot === key} onClick={() => go(key)}>
                      {name}
                      <ArrowRight size={17} aria-hidden />
                    </button>
                  ))}
                </div>
              )}
            </aside>
          )}
          {page === 'time' && <Uhr view={view} engine={viewer} close={dismiss} />}
          {!pane && page !== 'time' && (intro || help) && (
            <Hinweise walk={walking} extended={help} close={hideGuide} park={park} />
          )}
          {pane && help && <Hinweise walk={walking} extended={true} close={hideGuide} park={park} />}
          {page === 'time' && help && (
            <Hinweise walk={walking} extended={true} close={hideGuide} park={park} />
          )}
          <div className={s.rail} aria-label="Ansichten" role="group">
            {indoors ? (
              <>
                {tool(<ArrowLeft />, park ? 'Gebäude' : 'Garten', out)}
                {tool(<LayoutGrid />, 'Räume', () => setPage('rooms'), page === 'rooms', true)}
                {tool(<PlanIcon />, 'Grundriss', () => setPage('plan'), page === 'plan')}
              </>
            ) : park ? (
              <>
                {tool(<ListFilter />, 'Wohnungen', () => setPage('list'), page === 'list', true)}
                {walking || view.spot !== 'overview'
                  ? tool(<Rotate3d />, 'Überblick', () => go('overview'))
                  : tool(<Trees />, 'Garten', () => go('garden'))}
                {walking && view.spot !== 'garden' && tool(<Trees />, 'Garten', () => go('garden'))}
                {tool(<CarFront />, 'Tiefgarage', () => setPage('garage'), page === 'garage')}
              </>
            ) : (
              <>
                {tool(<DoorOpen />, 'Haus A', () => goIn('A'), false, true)}
                {tool(<House />, 'Haus B', () => goIn('B'))}
                {tool(<Compass />, 'Außen', () => setPage('outside'), page === 'outside')}
              </>
            )}
            {tool(<Sun />, 'Licht', () => setPage('time'), page === 'time')}
          </div>
          {walking && !pane && page !== 'time' && !help && (
            <div className={s.you} role="status">
              {sub}
            </div>
          )}
          {busy && (
            <div className={s.toast} role="status">
              <LumaSpin compact />
              {park ? 'Wohnung' : 'Haus'} wird eingerichtet
            </div>
          )}
          {notice && (
            <div className={s.toast} role="status">
              {notice}
            </div>
          )}
        </>
      )}
    </div>
  )
}
