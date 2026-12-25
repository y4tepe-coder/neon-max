'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import Beginn from '@/components/rundgang/Beginn'
import Grundriss from '@/components/rundgang/Grundriss'
import { etage, status, type Plan, type Wohnung } from '@/components/rundgang/typen'
import data from '../units.json'
import floors from '../floor.json'
import s from './Wohnen.module.css'

const units: Wohnung[] = data.lots
const plans: Plan[] = floors
const houses = Array.from(new Set(units.map((u) => u.id[0])))
const levels = Array.from(new Set(units.map((u) => u.floor))).sort((a, b) => b - a)
const sample = units.find((u) => u.id === 'A.05') || units[0]

export default function Finder() {
  const [picked, pick] = useState(sample)
  const [house, switchHouse] = useState(sample.id[0])
  const [rooms, switchRooms] = useState(0)
  const [free, onlyFree] = useState(false)
  const fits = (u: Wohnung) => (!free || u.state === 0) && (!rooms || u.rooms === rooms)
  const all = units.filter((u) => u.id[0] === house)
  const available = all.filter(fits)
  const unit = available.includes(picked) ? picked : available[0]
  function returnToFlat(id: string) {
    const chosen = units.find((u) => u.id === id)
    if (!chosen) return
    switchHouse(chosen.id[0])
    pick(chosen)
    // Keep filters unless they would hide the apartment just viewed.
    if (rooms && rooms !== chosen.rooms) switchRooms(0)
    if (free && chosen.state !== 0) onlyFree(false)
  }
  const updateHouse = (name: string) => {
    switchHouse(name)
    pick(units.find((u) => u.id[0] === name && u.bay === picked.bay && u.floor === picked.floor) || sample)
  }
  return (
    <section id="wohnungen" className={s.finder} aria-labelledby="finder-title">
      <div className={s.heading}>
        <div>
          <p className={s.label}>Die Wohnungen</p>
          <h2 id="finder-title">Welche passt zu Ihnen?</h2>
        </div>
        <p>Wählen Sie ein Haus und eine Wohnung. Der Grundriss und die 3D-Ansicht zeigen Ihre Auswahl.</p>
      </div>
      <div className={s.spread}>
        <div className={s.levels}>
          <div className={s.tabs} aria-label="Haus wählen" role="group">
            {houses.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === house}
                onClick={() => updateHouse(name)}
              >
                Haus {name}
              </button>
            ))}
          </div>
          <div className={s.controls}>
            <select
              aria-label="Zimmerzahl"
              value={rooms}
              onChange={(event) => switchRooms(Number(event.target.value))}
            >
              <option value="0">Alle Zimmerzahlen</option>
              {[2, 3, 4].map((count) => (
                <option key={count} value={count}>
                  {count} Zimmer
                </option>
              ))}
            </select>
            <label>
              <input type="checkbox" checked={free} onChange={(event) => onlyFree(event.target.checked)} />
              Nur freie
            </label>
          </div>
          <div className={s.grid} aria-label={'Wohnungen in Haus ' + house} role="group">
            {levels.map((level) => (
              <div key={level} className={s.storey}>
                <span>{etage(level)}</span>
                {all
                  .filter((u) => u.floor === level)
                  .map((u) => (
                    <button
                      type="button"
                      key={u.id}
                      onClick={() => pick(u)}
                      disabled={!fits(u)}
                      aria-pressed={u === unit}
                      data-state={u.state}
                      data-wohnung={u.id}
                    >
                      <b>
                        <i />
                        {u.id}
                      </b>
                      <span>
                        {u.rooms} Zi. · {u.area} m²
                      </span>
                      <span className="sr-only">
                        {etage(level)}, {status[u.state]}
                      </span>
                    </button>
                  ))}
              </div>
            ))}
          </div>
          <div className={s.key}>
            {status.map((label, index) => (
              <span key={index} data-state={index}>
                <i />
                {label}
              </span>
            ))}
          </div>
          <p className={s.count} aria-live="polite">
            {available.length} von {all.length} Wohnungen · Haus {house}
          </p>
        </div>
        <div id="simulation" className={s.preview}>
          {unit ? (
            <>
              <div className={s.top} aria-live="polite" aria-atomic="true">
                <h3>Wohnung {unit.id}</h3>
                <span data-state={unit.state}>
                  <i />
                  {status[unit.state]}
                </span>
                <p>
                  {etage(unit.floor)} · {unit.rooms} Zimmer · {unit.area} m²
                </p>
              </div>
              <div className={s.plan}>
                <Grundriss unit={unit} plan={plans[unit.bay]} />
              </div>
              <div className={s.actions}>
                <Beginn
                  project="west"
                  selection={unit.id}
                  onReturn={returnToFlat}
                  label="In 3D ansehen"
                  className={s.start}
                />
                <a
                  href={'/raeume/grundriss/Westpark-' + unit.id + '.pdf'}
                  download
                  aria-label={'Grundriss PDF für Wohnung ' + unit.id + ' herunterladen'}
                >
                  <Download size={17} aria-hidden /> Grundriss <small>PDF</small>
                </a>
              </div>
            </>
          ) : (
            <div className={s.empty}>
              <p>In diesem Haus passt gerade keine Wohnung zu Ihrer Auswahl.</p>
              <button
                type="button"
                onClick={() => {
                  switchRooms(0)
                  onlyFree(false)
                }}
              >
                Alle Wohnungen anzeigen
              </button>
            </div>
          )}
        </div>
      </div>
      <p className={s.demo}>Die Verfügbarkeiten sind Beispieldaten. Kein Verkaufsangebot.</p>
    </section>
  )
}
