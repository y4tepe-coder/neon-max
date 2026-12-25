import { useState } from 'react'
import { ArrowLeft, ArrowRight, Bookmark, Check, ChevronRight, Copy, Expand, Rotate3d, X } from 'lucide-react'
import Grundriss from './Grundriss'
import { status, etage, type Wohnung, type Plan } from './typen'
import s from './Bauten.module.css'

export type Filter = { building: string; rooms: number; available: number; level: number }
export const reset: Filter = { building: '', rooms: 0, available: -1, level: -1 }
export function fits(u: Wohnung, f: Filter) {
  return (
    (!f.building || u.id.startsWith(f.building)) &&
    (!f.rooms || u.rooms === f.rooms) &&
    (f.available < 0 || u.state === f.available) &&
    (f.level < 0 || u.floor === f.level)
  )
}

type Shared = {
  saved: Wohnung[]
  choose: (id: string) => void
  save: (id: string) => void
  compare: () => void
}
export function Merker({ u, saved, save }: { u: Wohnung; saved: Wohnung[]; save: Shared['save'] }) {
  const kept = saved.includes(u)
  return (
    <button
      type="button"
      className={s.keep}
      aria-label={u.id + (kept ? ' aus Vergleich entfernen' : ' zum Vergleich merken')}
      aria-pressed={kept}
      onClick={() => save(u.id)}
      title={kept ? 'Aus dem Vergleich entfernen' : 'Für Vergleich merken'}
    >
      <Bookmark size={17} strokeWidth={1.65} fill={kept ? 'currentColor' : 'none'} />
    </button>
  )
}
export function Zeile({ u }: { u: Wohnung }) {
  return (
    <span className={s.facts}>
      {etage(u.floor)} · {u.rooms} Zimmer · {u.area} m²
    </span>
  )
}
export function Kennung({ u }: { u: Wohnung }) {
  return (
    <span className={s.state} data-kind={u.state}>
      {status[u.state]}
    </span>
  )
}

export function Auswahl({
  items,
  filter,
  change,
  saved,
  choose,
  save,
  compare,
  rotate,
}: Shared & {
  rotate: () => void
  items: Wohnung[]
  filter: Filter
  change: (f: Filter) => void
}) {
  return (
    <>
      <div className={s.filters}>
        <div className={s.segment} role="group" aria-label="Haus auswählen">
          {['', 'A', 'B', 'C'].map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={name === filter.building}
              onClick={() => change({ ...filter, building: name })}
            >
              {name ? 'Haus ' + name : 'Alle'}
            </button>
          ))}
        </div>
        <div className={s.chooser}>
          <select
            aria-label="Verfügbarkeit"
            value={filter.available}
            onChange={(e) => change({ ...filter, available: Number(e.target.value) })}
          >
            <option value={-1}>Status</option>
            {status.map((x, i) => (
              <option key={x} value={i}>
                {x}
              </option>
            ))}
          </select>
          <select
            aria-label="Zimmerzahl"
            value={filter.rooms}
            onChange={(e) => change({ ...filter, rooms: Number(e.target.value) })}
          >
            <option value={0}>Zimmer</option>
            {[2, 3, 4].map((i) => (
              <option key={i} value={i}>
                {i} Zimmer
              </option>
            ))}
          </select>
          <select
            aria-label="Etage"
            value={filter.level}
            onChange={(e) => change({ ...filter, level: Number(e.target.value) })}
          >
            <option value={-1}>Etage</option>
            {[0, 1, 2, 3].map((i) => (
              <option key={i} value={i}>
                {etage(i)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className={s.results}>
        <span aria-live="polite">
          {items.length} Treffer · {items.filter((u) => u.state === 0).length} frei
        </span>
        {filter.building && (
          <button
            className={s.otherSide}
            type="button"
            onClick={rotate}
            aria-label={'Andere Seite von Haus ' + filter.building}
          >
            <Rotate3d aria-hidden size={15} /> Andere Seite
          </button>
        )}
        <button type="button" onClick={() => change(reset)}>
          Zurücksetzen
        </button>
      </div>
      <div className={s.scroller} key={Object.values(filter).join('.')} aria-label="Ergebnisse">
        {items.length === 0 && (
          <p>Kein passender Grundriss. Ändern Sie die Auswahl oder setzen Sie die Filter zurück.</p>
        )}
        {items.map((u) => (
          <div key={u.id} className={s.row}>
            <button type="button" onClick={() => choose(u.id)} data-flat={u.id}>
              <span>
                <strong>{u.id}</strong>
                <Zeile u={u} />
              </span>
              <Kennung u={u} />
              <ChevronRight size={15} aria-hidden />
            </button>
            <Merker u={u} saved={saved} save={save} />
          </div>
        ))}
      </div>
      {saved.length > 0 && (
        <button type="button" className={s.shelf} onClick={compare}>
          <Bookmark size={16} aria-hidden />
          {saved.map((u) => u.id).join(' und ')}{' '}
          <span>
            Vergleich <ArrowRight size={15} />
          </span>
        </button>
      )}
    </>
  )
}
export function Einheit({
  u,
  plan,
  saved,
  save,
  compare,
  back,
  enter,
  openPlan,
}: Omit<Shared, 'choose'> & {
  u: Wohnung
  plan: Plan
  back: () => void
  enter: () => void
  openPlan: () => void
}) {
  const [copied, setCopied] = useState('')
  async function copy() {
    const link = new URL(
      location.pathname === '/westpark/wohnen' ? location.pathname : '/westpark',
      location.origin,
    )
    link.searchParams.set('wohnung', u.id)
    try {
      await navigator.clipboard.writeText(link.href)
      setCopied('Kopiert')
    } catch {
      setCopied(link.href)
    }
  }
  return (
    <>
      <div className={s.meta}>
        <Kennung u={u} />
        <Zeile u={u} />
      </div>
      <button
        type="button"
        className={s.mapSmall}
        aria-label={'Grundriss ' + u.id + ' vergrößern'}
        onClick={openPlan}
      >
        <Grundriss plan={plan} unit={u} compact />
        <span>
          <Expand size={16} aria-hidden /> Grundriss
        </span>
      </button>
      <button type="button" className={s.action} onClick={enter}>
        Wohnung betreten <ArrowRight size={18} aria-hidden />
      </button>
      <div className={s.tools}>
        <button type="button" onClick={back}>
          <ArrowLeft size={16} aria-hidden />
          Alle
        </button>
        <button type="button" aria-pressed={saved.includes(u)} onClick={() => save(u.id)}>
          <Bookmark size={15} aria-hidden fill={saved.includes(u) ? 'currentColor' : 'none'} />
          {saved.includes(u) ? 'Gemerkt' : 'Merken'}
        </button>
        <button type="button" onClick={copy}>
          {copied ? <Check size={16} aria-hidden /> : <Copy size={15} aria-hidden />}
          {copied === 'Kopiert' ? 'Kopiert' : 'Link'}
        </button>
      </div>
      {copied.startsWith('http') && (
        <input
          aria-label="Link zur Wohnung"
          className={s.copy}
          readOnly
          value={copied}
          onFocus={(e) => e.target.select()}
        />
      )}
      {saved.length === 2 && (
        <button type="button" className={s.shelf} onClick={compare}>
          {saved.map((i) => i.id).join(' und ')} vergleichen <ArrowRight size={17} aria-hidden />
        </button>
      )}
    </>
  )
}

export function Vergleich({
  saved,
  plans,
  choose,
  save,
  back,
}: Omit<Shared, 'compare'> & { plans: Plan[]; back: () => void }) {
  return (
    <>
      <div className={s.pair}>
        {saved.map((u) => (
          <div key={u.id}>
            <div>
              <b>{u.id}</b>
              <button type="button" aria-label={u.id + ' entfernen'} onClick={() => save(u.id)}>
                <X size={16} />
              </button>
            </div>
            <button className={s.mini} type="button" onClick={() => choose(u.id)}>
              <div>
                <Grundriss plan={plans[u.bay]} unit={u} compact />
              </div>
              <Kennung u={u} />
              <span>{u.rooms} Zimmer</span>
              <span>
                {u.area} m² · {etage(u.floor)}
              </span>
              <strong>
                Öffnen <ArrowRight size={15} aria-hidden />
              </strong>
            </button>
          </div>
        ))}
        {saved.length === 1 && (
          <button className={s.empty} type="button" onClick={back}>
            Zweite Wohnung wählen <ArrowRight size={17} />
          </button>
        )}
      </div>
      <button type="button" onClick={back} className={s.shelf}>
        <ArrowLeft size={15} aria-hidden /> Zur Wohnungsliste
      </button>
    </>
  )
}
