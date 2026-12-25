import { ArrowUpRight } from 'lucide-react'
import ServiceList from './ServiceList'
import NearPhoto from './NearPhoto'
import { katalog, reihenfolge } from './projekte'
import s from './Sections.module.css'

export function Projects() {
  return (
    <section id="projekte" className={s.paper} aria-labelledby="p-title">
      <div className={s.inner}>
        <div className={s.top}>
          <div>
            <div className={s.label}>Arbeiten von NEON BW</div>
            <h2 id="p-title">In 3D erkunden.</h2>
          </div>
          <p>Vom Einfamilienhaus bis zum Wohnquartier. Gehen Sie direkt im Browser durch die Räume.</p>
        </div>
        <div className={s.trio}>
          {reihenfolge.map((projekt) => {
            const item = katalog[projekt]
            const villa = projekt === 'villa'
            return (
              <a href={item.link} key={projekt} className={s.story} id={villa ? 'villa' : undefined}>
                <div className={s.visual}>
                  <NearPhoto
                    optimized
                    name={villa ? 'vo-fassade' : item.hero}
                    sizes="(max-width: 760px) 92vw, (max-width: 980px) 40vw, 32vw"
                    alt={villa ? 'Villa am Obstgarten mit Terrasse und Garten in der Abendsonne' : item.alt}
                    distance={230}
                  />
                </div>
                <div className={s.caption}>
                  <div>
                    <p>
                      {villa
                        ? 'Planungsprojekt · 3D-Modell'
                        : projekt === 'west'
                          ? 'Wohnquartier · 48 Wohnungen'
                          : 'Zwei Haushälften · je 155 m²'}
                    </p>
                    <h3>{item.title}</h3>
                  </div>
                  <ArrowUpRight strokeWidth={1.5} aria-hidden />
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="leistungen" className={s.paper} aria-labelledby="l-title">
      <div className={s.list}>
        <div>
          <div className={s.label}>Leistungen</div>
          <h2 id="l-title">
            Einzeln oder
            <br /> im Paket.
          </h2>
          <p>
            Für Ihr Bauvorhaben kombiniere ich Bilder, Rundgang und Film auf einer Projektwebsite mit
            Wohnungsfinder. Preise auf Anfrage.
          </p>
          <a className={s.link} href="/architekturvisualisierung">
            Das Gesamtpaket <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
        <ServiceList />
      </div>
    </section>
  )
}
