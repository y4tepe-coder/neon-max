import SearchData from '@/components/studio/SearchData'
import { pageMeta } from '@/lib/search'
import type { Metadata } from 'next'
import WebFeature from '@/components/studio/WebFeature'
import FounderSection from '@/components/home/FounderSection'
import ClosingCTA from '@/components/home/ClosingCTA'
import { ArrowUpRight } from 'lucide-react'
import NearPhoto from '@/components/studio/NearPhoto'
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
      <WebFeature detail />
      <section id="leistungen" className={s.main}>
        <div id="fuer-wen" className={s.top}>
          <p className="studio-label">Webdesign</p>
          <h2>Was soll Ihre Website leisten?</h2>
        </div>
        <div className={s.rows}>
          {[
            [
              'websites',
              'Ihr Unternehmen vorstellen',
              'Was bieten Sie an und wem helfen Sie? Ich ordne Ihre Inhalte, gestalte den Auftritt und entwickle die Seite für Smartphone und Desktop.',
            ],
            [
              'neuer-auftritt',
              'Den Auftritt erneuern',
              'Sie möchten Ihr Logo behalten, die Seite lädt aber zu langsam? Wir sichten Ihren Bestand, übernehmen die wichtigen Inhalte und sorgen dafür, dass alte Links weiter funktionieren.',
            ],
            [
              'kontaktwege',
              'Anfragen erleichtern',
              'Vom ersten Eindruck bis zum Termin. Ich baue das passende Formular oder Ihre Terminbuchung direkt in die Website ein.',
            ],
          ].map(([id, title, text], i) => (
            <article id={id} key={id}>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <a id="inhalte" href="/westpark/wohnen">
          <NearPhoto
            optimized
            distance={140}
            name="wp-hof"
            alt="Drei Wohnhäuser am begrünten Innenhof des Westparks"
            sizes="(max-width:720px) 90vw, 43vw"
          />
          <div>
            <p className="studio-label">Projektwebsite · Westpark</p>
            <h2>48 Wohnungen, eine Website.</h2>
            <p>
              Im Westpark finden Interessenten freie Wohnungen, sehen den Grundriss und betreten ihre Auswahl
              direkt im 3D-Modell.
            </p>
            <b>
              Beispiel öffnen <ArrowUpRight aria-hidden size={20} />
            </b>
          </div>
        </a>
        <div id="ablauf" className={s.top}>
          <p className="studio-label">Ablauf</p>
          <h2>Erst ansehen, dann freigeben.</h2>
          <p>
            Sie erzählen mir von Ihrem Vorhaben. Ich erstelle ein Angebot und zeige Ihnen die Website vor dem
            Start als interaktive Vorschau. Wir besprechen die Details, ich arbeite Ihre Änderungen ein. Erst
            mit Ihrer Freigabe geht die Seite online.
          </p>
          <p>Preise auf Anfrage.</p>
        </div>
      </section>
      <FounderSection />
      <ClosingCTA topic="webdesign" />
    </>
  )
}
