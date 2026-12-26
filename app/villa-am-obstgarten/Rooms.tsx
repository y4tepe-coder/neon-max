'use client'

import { useState, type KeyboardEvent } from 'react'
import { ArrowDownRight } from 'lucide-react'
import NearPhoto from '@/components/studio/NearPhoto'
import s from './Villa.module.css'

const views = [
  ['vo-wohnen', 'Wohnbereich', 'Helle Sofalandschaft vor der Glasfront zum Garten'],
  ['vo-kueche', 'Küche', 'Blick von der Kücheninsel über den Esstisch bis zu den Bäumen'],
  ['vo-essen', 'Essplatz', 'Tageslicht am Esstisch vor dem Eckfenster'],
  ['vo-abend', 'Abendlicht', 'Der Esstisch mit eingeschalteter Pendelleuchte in der Dämmerung'],
]

export default function Rooms() {
  const [selected, choose] = useState(0)
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = (
      {
        ArrowRight: index + 1,
        ArrowDown: index + 1,
        ArrowLeft: index - 1,
        ArrowUp: index - 1,
        Home: 0,
        End: views.length - 1,
      } as Record<string, number>
    )[event.key]
    if (next === undefined) return
    event.preventDefault()
    const i = (next + views.length) % views.length
    choose(i)
    event.currentTarget.parentElement?.querySelectorAll('button')[i].focus({ preventScroll: true })
  }
  return (
    <section id="ansichten" aria-labelledby="raumtitel" className={s.rooms}>
      <div className={s.notes}>
        <p className={s.kicker}>Innenansichten</p>
        <h2 id="raumtitel">Das Haus.</h2>
        <p>
          Küche, Essplatz und Wohnzimmer teilen sich eine offene Etage. Die Fenster reichen über die Ecke und
          geben von jedem Platz den Blick in den Garten frei.
        </p>
        <div className={s.tabs} role="tablist" aria-label="Innenansichten">
          {views.map(([name, title], i) => (
            <button
              type="button"
              key={name}
              role="tab"
              id={'raum-' + i}
              aria-controls={'foto-' + i}
              aria-selected={selected === i}
              tabIndex={selected === i ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => navigate(e, i)}
            >
              <span>0{i + 1}</span>
              {title}
              <ArrowDownRight size={20} strokeWidth={1.3} aria-hidden />
            </button>
          ))}
        </div>
      </div>
      <div className={s.photo}>
        {views.map(([name, , alt], i) => (
          <div
            id={'foto-' + i}
            role="tabpanel"
            key={name}
            aria-labelledby={'raum-' + i}
            aria-hidden={selected !== i}
            tabIndex={selected === i ? 0 : -1}
          >
            <NearPhoto name={name} distance={160} alt={alt} sizes="(max-width:800px) 91vw, 51vw" />
          </div>
        ))}
      </div>
    </section>
  )
}
