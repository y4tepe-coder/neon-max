import type { Metadata } from 'next'
import ClosingCTA from '@/components/home/ClosingCTA'
import ServicePrice from '@/components/studio/ServicePrice'
import { pageMeta } from '@/lib/search'
import SearchData from '@/components/studio/SearchData'
import WebFeature from '@/components/studio/WebFeature'
import s from './Web.module.css'

const title = 'Webdesign für Unternehmen im Raum Stuttgart'
const description =
  'Individuelle Websites für Unternehmen und Immobilienprojekte. Mit Projektbeispielen, Anfrageformular und Terminbuchung. Webdesign aus Leinfelden-Echterdingen.'
export const metadata: Metadata = pageMeta('/webdesign', title, description, 'webdesign')

export default function Webdesign() {
  return (
    <>
      <SearchData
        page={['/webdesign', 'Webdesign']}
        service="Webdesign für Unternehmen und Immobilienprojekte"
        description={description}
      />
      <WebFeature />
      <section id="leistungen" aria-labelledby="ablauf" className={s.main}>
        <h2 id="ablauf">So entsteht Ihre Website.</h2>
        <div id="fuer-wen">
          <p id="neuer-auftritt">
            Gemeinsam entscheiden wir, welche Leistungen oder Wohnungen Sie in den Mittelpunkt stellen.
          </p>
          <p id="websites">
            <span id="inhalte">Aus Ihren Texten und Bildern erstelle ich eine klickbare Vorschau.</span>{' '}
            <span id="kontaktwege">
              Sie testen die Seiten in Ruhe und entscheiden, wann sie online gehen.
            </span>
          </p>
        </div>
      </section>
      <ServicePrice category="webdesign" />
      <ClosingCTA topic="webdesign" />
    </>
  )
}
