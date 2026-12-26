import ServicePrice from '@/components/studio/ServicePrice'
import ClosingCTA from '@/components/home/ClosingCTA'
import SearchData from '@/components/studio/SearchData'
import { pageMeta } from '@/lib/search'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import Photo from '@/components/studio/Photo'
import NearPhoto from '@/components/studio/NearPhoto'
import s from './Architecture.module.css'

const title = 'Architekturvisualisierung im Raum Stuttgart'
const description =
  '3D-Renderings, interaktive Wohnungsfinder, Rundgänge und Websites für Wohnprojekte. Beispiele vom Einfamilienhaus bis zum Quartier mit 48 Wohnungen.'
export const metadata: Metadata = pageMeta('/architekturvisualisierung', title, description, 'architektur')

const demos = [
  [
    '01',
    'Innen- und Außenbilder',
    'Doppelhaus im Remstal',
    'Sehen Sie die Fassade, den Wohnbereich und die Terrasse aus verschiedenen Blickwinkeln.',
    'rem-terrasse',
    'Esstisch unter der Pergola vor dem Wohnraum des Doppelhauses',
    '/galerie?projekt=doppel',
    'Bilder ansehen',
  ],
  [
    '02',
    'Begehbares 3D-Modell',
    'Villa am Obstgarten',
    'Gehen Sie vom Wohnzimmer in den Garten und vergleichen Sie das Licht am Morgen und am Abend.',
    'vo-fassade',
    'Villa am Obstgarten mit Terrasse und Garten',
    '/3d-visualisierung',
    'Villa erkunden',
  ],
  [
    '03',
    'Projektfilm',
    'Westpark in 24 Sekunden',
    'Ein kurzer Film führt vom begrünten Innenhof bis auf die Loggia.',
    'wp-licht',
    'Klinkerfassaden und begrünte Dächer in der Abendsonne',
    '/westpark/wohnen#film',
    'Zum Film',
  ],
  [
    '04',
    'Projektwebsite mit Wohnungsfinder',
    'Eine von 48 Wohnungen',
    'Filtern Sie nach Etage und Zimmerzahl und vergleichen Sie freie Wohnungen.',
    'wp-hof',
    'Drei Wohnhäuser um einen grünen Innenhof',
    '/westpark/wohnen',
    'Projektwebsite öffnen',
  ],
]
const steps = [
  [
    'Pläne sichten',
    'Sie zeigen mir Grundrisse, Schnitte und Ansichten. Wir klären, welche Räume und Entscheidungen im Mittelpunkt stehen.',
  ],
  [
    'Entwurf prüfen',
    'Sie erhalten eine erste Vorschau. Gemeinsam stimmen wir Perspektiven, Ausstattung und Material ab.',
  ],
  [
    'Projekt übergeben',
    'Sie erhalten die fertigen Bilder und den Film. Den Rundgang können Sie verlinken oder direkt in Ihre Website einbinden.',
  ],
]
export default function Architecture() {
  return (
    <>
      <SearchData
        page={['/architekturvisualisierung', 'Architekturvisualisierung']}
        service="3D-Renderings und Projektwebsites für Wohnprojekte"
        description={description}
      />
      <section className={s.hero} data-nav-theme="dark">
        <div>
          <div className={s.copy}>
            <p>Architekturvisualisierung · Region Stuttgart</p>
            <h1>
              Ein Modell für
              <br /> Ihr Bauprojekt<span>.</span>
            </h1>
            <p>
              Aus Ihren Plänen erstelle ich ein 3D-Modell. So können Sie Räume schon vor Baubeginn betreten,
              Materialien vergleichen und den Lichteinfall prüfen.
            </p>
            <div>
              <a href="/westpark">
                Westpark ansehen <ArrowUpRight size={17} aria-hidden />
              </a>
              <a href="#kontakt-formular">
                Projekt anfragen <ArrowUpRight size={17} aria-hidden />
              </a>
            </div>
          </div>
          <figure>
            <a href="/westpark" aria-label="Westpark mit allen 48 Wohnungen ansehen">
              <Photo
                optimized
                name="wp-loggia"
                alt="Wohnung A.05 von außen mit Loggia und Esstisch"
                sizes="(max-width:940px) 95vw, 55vw"
                eager
              />
            </a>
            <a className={s.unit} href="/westpark?wohnung=A.05">
              <i /> A.05 <span>2 Zi. · 60 m²</span> <ArrowUpRight size={15} aria-hidden />
            </a>
            <figcaption>Westpark · Wohnung A.05</figcaption>
          </figure>
        </div>
      </section>
      <section className={s.work} id="beispiele">
        <div className={s.head}>
          <div>
            <p>Leistungen &amp; Beispiele</p>
            <h2>
              Bilder, Film und
              <br /> Rundgang.
            </h2>
          </div>
          <p>
            Aus demselben 3D-Modell entstehen Bilder fürs Exposé, ein Film für die Projektwebsite oder ein
            Rundgang. Im Browser wählen Ihre Kunden selbst, welche Wohnung sie besichtigen.{' '}
            <a href="#preise" className="underline underline-offset-4">
              Zum Einstiegspreis
            </a>
          </p>
        </div>
        <div className={s.grid}>
          {demos.map(([num, offer, title, info, image, alt, href, link]) => (
            <a key={num} href={href}>
              <div className={s.frame}>
                <NearPhoto name={image} alt={alt} sizes="(max-width:720px) 90vw, 44vw" />
              </div>
              <p>
                {num} &nbsp; / &nbsp; {offer}
              </p>
              <h3>{title}</h3>
              <p>{info}</p>
              <span>
                {link} <ArrowUpRight size={17} aria-hidden />
              </span>
            </a>
          ))}
        </div>
        <div className={s.foot}>
          <span>Alle drei Rundgänge laufen direkt im Browser.</span>
          <a href="/galerie">
            Zur Galerie <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </section>
      <section className={s.process}>
        <div>
          <p>Ablauf</p>
          <h2>Von den Plänen zur Übergabe.</h2>
          <ol>
            {steps.map(([name, copy], i) => (
              <li key={name}>
                <small>0{i + 1}</small>
                <h3>{name}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ServicePrice category="3d" />
      <ClosingCTA topic="3d" />
    </>
  )
}
