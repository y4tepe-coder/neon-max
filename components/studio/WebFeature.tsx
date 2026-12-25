'use client'
import { useState } from 'react'
import { Monitor, Smartphone, ArrowUpRight, ArrowRight } from 'lucide-react'
import NearPhoto from './NearPhoto'
import s from './WebFeature.module.css'
export default function WebFeature({ detail = false }: { detail?: boolean }) {
  const [mobile, set] = useState(false)
  const [project, select] = useState<'envt' | 'west'>('envt')
  const client = project === 'envt'
  const path = client ? 'https://envt.de/' : '/westpark/wohnen'
  const newTab = client ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const Heading = detail ? 'h1' : 'h2'
  return (
    <section
      id={detail ? 'start' : 'webdesign'}
      className={s.web}
      aria-label="Webdesign"
      data-nav-theme="dark"
    >
      <div className={s.wrap} data-detail={detail}>
        <div className={s.text}>
          <div>{detail ? 'Webdesign aus der Region Stuttgart' : 'Webdesign'}</div>
          <Heading>
            {detail ? (
              <>
                Ihre Firma.
                <br />
                Ihre Website<span>.</span>
              </>
            ) : (
              <>
                Websites für
                <br />
                Unternehmen<span>.</span>
              </>
            )}
          </Heading>
          <p>
            {client
              ? 'Für EnVT habe ich eine Website gestaltet, auf der Eigentümer Leistungen vergleichen und direkt eine Energieberatung anfragen können.'
              : 'Im Westpark wählen Interessenten am Gebäude eine Wohnung aus und betreten sie direkt im Browser.'}
          </p>
          <a href={detail ? '#kontakt-formular' : '/webdesign'}>
            {detail ? 'Website anfragen' : 'Webdesign entdecken'} <ArrowUpRight size={19} aria-hidden />
          </a>
        </div>
        <div className={s.visual}>
          <div className={s.surface} data-mobile={mobile}>
            {client ? (
              <a
                className={s.client}
                href={path}
                {...newTab}
                aria-label="Website von EnVT Energieberatung in neuem Tab öffnen"
              >
                <NearPhoto
                  distance={285}
                  name={mobile ? 'envt-mobil' : 'envt-desktop'}
                  alt={'EnVT Energieberatung, ' + (mobile ? 'Mobilansicht' : 'Desktopansicht')}
                  eager={detail}
                  sizes={mobile ? '(max-width:520px) 46vw, 18vw' : '(max-width:900px) 86vw, 45vw'}
                />
              </a>
            ) : (
              <a className={s.art} href={path} title="Wohnprojekt Westpark öffnen">
                <NearPhoto
                  distance={285}
                  optimized
                  name="wp-hof"
                  alt=""
                  eager={detail}
                  sizes={mobile ? '(max-width:900px) 32vw, 18vw' : '(max-width:900px) 88vw, 50vw'}
                />
                <div>
                  <b>Westpark</b>
                  <small>Quartier 　Wohnungen 　Film</small>
                  <em>☰</em>
                </div>
                <strong>
                  Wohnen
                  <br />
                  im Grünen.
                </strong>
                <span>
                  Wohnung finden <ArrowRight size={13} />
                </span>
              </a>
            )}
          </div>
          <div className={s.toolbar}>
            <div role="group" aria-label="Webprojekte">
              <button onClick={() => select('envt')} aria-pressed={client}>
                EnVT
              </button>
              <button onClick={() => select('west')} aria-pressed={project === 'west'}>
                <span>Wohnprojekt</span>
                <span>Westpark</span>
              </button>
            </div>
            <div>
              <button aria-label="Desktopansicht" onClick={() => set(false)} aria-pressed={!mobile}>
                <Monitor size={19} />
              </button>
              <button aria-label="Mobilansicht" onClick={() => set(true)} aria-pressed={mobile}>
                <Smartphone size={18} />
              </button>
            </div>
          </div>
          <div className={s.note}>
            <span aria-live="polite">
              {client ? 'Kundenprojekt · EnVT Energieberatung' : 'Projektwebsite · Westpark'}
            </span>
            <a href={path} {...newTab}>
              {client ? 'Website öffnen' : 'Beispiel öffnen'} <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
