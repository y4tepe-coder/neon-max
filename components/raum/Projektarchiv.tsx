'use client'

import { useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Camera, Clapperboard, PencilLine, ScanLine, X } from 'lucide-react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import s from './archiv.module.css'

const Ideenskizze = dynamic(() => import('./Ideenskizze'))

const material = [
  { title:'Skizze', icon:PencilLine, subject:'Ein Tisch mit Blick in den Garten',
    text:'Eine Skizze ergänzt den Bauplan. Hier zeigt sie, wo Tisch und Sofa stehen sollen. Ziehen Sie den Regler zum Vergleich mit dem Modell.',
    input:'Beispielskizze', output:'3D-Modell' },
  { title:'Plan', icon:ScanLine, subject:'Zwei Wände weniger',
    text:'Bemaßte Grundrisse, Schnitte und Ansichten bilden die Grundlage für das Modell. Ziehen Sie den Regler über die beiden markierten Wände.',
    input:'Ursprünglicher Bauplan', output:'Offener Entwurf' },
  { title:'Foto', icon:Camera, subject:'Von Balkonen zur Glasfront',
    text:'Fotos zeigen, wie das Haus heute aussieht. Wo aktuell die Balkone liegen, reichen die Wohnräume im Entwurf bis zur neuen Glasfront.',
    input:'Gartenseite heute', output:'Gartenseite im Entwurf' },
  { title:'Video', icon:Clapperboard, subject:'Vom Gartenweg auf die Terrasse',
    text:'Ein kurzes Handyvideo zeigt mir den Gartenweg und den alten Obstbaum. Im Modell sehen Sie, wie viel Platz vor der Terrasse bleibt.',
    input:'Gartenweg heute', output:'Terrasse im Entwurf' },
] as const

export default function Projektarchiv() {
  const modal = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [i, choose] = useState(1)
  const [frame, setFrame] = useState(3)
  const [cut, setCut] = useState(100)
  const item = material[i]
  function show(index:number) {
    setCut(index === 0 ? 100 : 54)
    choose(index)
    if (modal.current) modal.current.scrollTop = 0
  }

  return (
    <div className={s.strip}>
      <button type="button" aria-haspopup="dialog" data-unterlagen onClick={() => {
        show(1)
        setOpen(true)
        modal.current?.showModal()
      }}>
        Projektunterlagen vergleichen <ArrowUpRight size={17} aria-hidden />
      </button>
      <noscript><style>{'[data-unterlagen]{display:none!important}'}</style></noscript>
      <dialog ref={modal} className={s.archive} aria-label="Beispiele für Projektunterlagen" onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        <div>
          <div className={s.bar}>
            <div role="group" aria-label="Unterlage auswählen">
              {material.map(({ title, icon: Icon }, index) => (
                <button type="button" key={title} aria-pressed={i === index} onClick={() => show(index)}>
                  <Icon size={16} aria-hidden /> {title}
                </button>
              ))}
            </div>
            <button type="button" aria-label="Vergleich schließen" onClick={() => modal.current?.close()}><X size={21} aria-hidden /></button>
          </div>
          {open && <div key={i} className={s.detail}>
            <h3 aria-live="polite">{item.subject}</h3>
            <p>{item.text}</p>
            {i < 2 ? (
              <>
                <div className={s.wipe} data-note={cut > 68} style={{ '--cut':cut + '%' } as CSSProperties}>
                  {i === 0 ? <Image src="/raum/aufsicht.webp" width={1600} height={900} alt="Aufsicht auf Sofa, Esstisch und Fenster im eingerichteten Modell" unoptimized /> :
                    <Image src="/raum/aufbau-plan.webp" width={1280} height={720} alt="Überarbeiteter Grundriss mit offenem Wohn- und Essbereich" unoptimized />}
                  <div className={s.overlay} style={{ clipPath:'inset(0 ' + (100 - cut) + '% 0 0)' }}>
                    {i === 0 ? <Ideenskizze /> :
                      <Image src="/raum/vergleich.webp" width={1280} height={720} unoptimized alt="Die drei bisherigen Zimmer im ursprünglichen Bauplan" />}
                  </div>
                  <span style={{ left: 'clamp(1.13rem, var(--cut), 100% - 1.13rem)' }} aria-hidden>↔</span>
                  <input type="range" aria-label={i ? 'Anteil des Originalplans' : 'Anteil der Skizze'} min="0" max="100"
                    value={cut} aria-valuetext={cut + ' % ' + item.input + ', ' + (100-cut) + ' % ' + item.output} onChange={e => setCut(+e.target.value)} />
                </div>
                <div className={s.pair}><span>{item.input}</span><span>{item.output}</span></div>
              </>
            ) : (
              <div className={s.gallery}>
                <figure>
                  {i === 2 ? <Image src="/raum/gartenfassade.webp" width={1050} height={1400} unoptimized alt="Die bestehende Gartenfassade mit offenen Balkonen" />
                    : <div className={s.motion} role="img" aria-label="Einzelbild des Gartenvideos"
                        style={{ backgroundPositionX: (100 * frame / 7) + '%' }} />}
                  <figcaption>{item.input}</figcaption>
                </figure>
                <figure>
                  <Image src={i === 2 ? '/raum/fassade.webp' : '/raum/garten.webp'} alt={i === 2 ? 'Gartenfassade mit verglastem Anbau' : 'Terrasse und Obstbaum im Modell'} width={1480} height={833} unoptimized />
                  <figcaption>{item.output}</figcaption>
                </figure>
              </div>
            )}
            {i === 3 && <label className={s.seek}>
              Videobild <input type="range" aria-label="Videobild von 01:08 bis 01:15 wählen" min="0" max="7" step="1" value={frame} onChange={e => setFrame(+e.target.value)} />
              <output>01:{String(8 + frame).padStart(2,'0')}</output>
            </label>}
          </div>}
        </div>
      </dialog>
    </div>
  )
}
