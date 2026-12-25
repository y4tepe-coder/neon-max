import { useEffect, useRef, type PointerEvent } from 'react'
import { ArrowRight, Hand, Move, Sun, X } from 'lucide-react'
import type { Blick, Steuerung } from './typen'
import { uhrzeit } from './typen'
import s from './Bauten.module.css'

export function Gehen({ engine }: { engine: Steuerung }) {
  const handle = useRef<HTMLSpanElement>(null)
  const finger = useRef<number | null>(null)
  function move(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerId !== finger.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - r.left - r.width / 2) / (r.width * 0.32)
    const dy = (e.clientY - r.top - r.height / 2) / (r.height * 0.32)
    const m = Math.max(1, Math.hypot(dx, dy))
    const x = dx / m,
      y = dy / m
    if (handle.current)
      handle.current.style.transform =
        'translate(' + x * r.width * 0.262 + 'px,' + y * r.height * 0.262 + 'px)'
    engine.joystick(x, -y)
  }
  function up() {
    finger.current = null
    if (handle.current) handle.current.style.transform = ''
    engine.joystick(0, 0)
  }
  useEffect(
    () => () => {
      engine.joystick(0, 0)
    },
    [engine],
  )
  return (
    <button
      type="button"
      className={s.pad}
      tabIndex={-1}
      title="Steuerkreis zum Gehen"
      aria-label="Zum Gehen ziehen oder die Pfeiltasten benutzen"
      onPointerDown={(e) => {
        finger.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
    >
      <span ref={handle}>
        <Move size={18} aria-hidden />
      </span>
    </button>
  )
}

export function Uhr({ engine, view, close }: { engine: Steuerung; view: Blick; close: () => void }) {
  return (
    <div className={s.sun} role="region" aria-label="Tageszeit ändern">
      <div>
        <label htmlFor="tageszeit">
          <Sun size={18} aria-hidden /> Tageszeit
        </label>
        <output htmlFor="tageszeit">{uhrzeit(view.day)} Uhr</output>
        <button type="button" aria-label="Lichtsteuerung schließen" onClick={close}>
          <X size={17} />
        </button>
      </div>
      <input
        id="tageszeit"
        min="420"
        max="1290"
        type="range"
        step="5"
        value={Math.round(view.day * 60)}
        aria-valuetext={uhrzeit(view.day) + ' Uhr'}
        onChange={(e) => engine.time(e.currentTarget.valueAsNumber / 60)}
      />
      <div>
        {[8, 13, 17, 20.5].map((hour, i) => (
          <button type="button" key={hour} aria-pressed={view.day === hour} onClick={() => engine.time(hour)}>
            {['Morgens', 'Mittags', 'Nachmittags', 'Abends'][i]}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Hinweise({
  walk,
  park,
  extended,
  close,
}: {
  walk: boolean
  park: boolean
  extended: boolean
  close: () => void
}) {
  return (
    <div className={s.hint} data-help={extended} role="region" aria-label="Kurze Einweisung">
      <Hand size={23} strokeWidth={1.5} aria-hidden />
      <div>
        <strong>
          {walk ? 'Umsehen und gehen' : park ? 'Eine Wohnung auswählen' : 'Eine Haushälfte betreten'}
        </strong>
        <p>
          {walk
            ? 'Ziehen zum Umsehen. Tippen Sie zum Gehen auf den Boden oder nutzen Sie die Pfeiltasten.'
            : 'Ziehen zum Drehen, mit zwei Fingern oder dem Mausrad zoomen. ' +
              (park ? 'Wählen Sie ein Fenster am Gebäude.' : 'Tippen Sie auf Haus A oder B.')}
        </p>
        {extended && (
          <>
            <p>
              {walk
                ? 'Mit W, A, S und D bewegen Sie sich frei, mit den Pfeiltasten drehen Sie sich oder gehen vor und zurück. Auf dem Handy nutzen Sie den Steuerkreis.'
                : 'Mit zwei Fingern oder gedrückter rechter Maustaste verschieben Sie die Ansicht. Mit den Pfeiltasten drehen und zoomen Sie.'}
            </p>
            <p>
              {park
                ? 'Unter „Wohnungen“ sehen Sie den Status am Gebäude und können zwei Grundrisse vergleichen.'
                : 'Im Grundriss wechseln Sie die Etage. Tippen Sie auf einen Raumnamen, um dorthin zu gelangen.'}
            </p>
            <button type="button" onClick={close} className={s.action}>
              Verstanden <ArrowRight size={17} aria-hidden />
            </button>
          </>
        )}
      </div>
      <button type="button" aria-label="Einweisung schließen" onClick={close}>
        <X size={18} />
      </button>
    </div>
  )
}
