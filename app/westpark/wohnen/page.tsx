import SearchData from '@/components/studio/SearchData'
import { film, pageMeta, studio } from '@/lib/search'
import type { Metadata } from 'next'
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import Link from 'next/link'
import Cover from '@/components/studio/Cover'
import NearPhoto from '@/components/studio/NearPhoto'
import Launchfilm from '@/components/raum/Launchfilm'
import Tour from '@/components/panorama/Tour'
import Finder from './Finder'
import FilmPreview from './FilmPreview'
import { filme } from '@/lib/filme'
import s from './Wohnen.module.css'

const title = 'Westpark Tübingen – Wohnen im Grünen'
const description =
  'Drei Häuser am Garten. Entdecken Sie den Westpark im Film, vergleichen Sie 48 Wohnungen und erkunden Sie die Grundrisse in 3D. Projektwebsite von NEON BW.'
export const metadata: Metadata = pageMeta('/westpark/wohnen', title, description, 'westpark')

function Signet() {
  return (
    <svg aria-hidden viewBox="0 0 42 32" width={42} height={32} fill="none" stroke="currentColor">
      {[0, 7, 14].map((x) => (
        <path key={x} d="M1 3 14 29 27 3" transform={'translate(' + x + ' 0)'} strokeWidth="1.55" />
      ))}
    </svg>
  )
}

export default function Page() {
  return (
    <article className={s.site}>
      <SearchData
        page={['/westpark/wohnen', 'Wohnen im Grünen']}
        parent={['/westpark', 'Westpark']}
        main={{
          '@type': 'VideoObject',
          name: film.name,
          description: film.description,
          contentUrl: film.contentUrl,
          thumbnailUrl: film.thumbnailUrl,
          uploadDate: film.uploadDate,
          duration: 'PT' + film.seconds + 'S',
          publisher: studio,
          inLanguage: 'de',
        }}
      />
      <section id="start" className={s.hero} aria-labelledby="westpark-title">
        <Cover
          project="west"
          sizes="(max-aspect-ratio: 8/5) 149vh, 100vw"
          alt="Drei Wohnhäuser aus rotem Klinker öffnen sich zu einem grünen Innenhof"
        />
        <FilmPreview />
        <header>
          <a className={s.brand} href="#start">
            <Signet />
            Westpark
          </a>
          <nav aria-label="Westpark">
            <a href="#quartier">Quartier</a>
            <a href="#wohnungen">Wohnungen</a>
            <a href="#musterwohnung">Rundgang</a>
            <Link href="/" prefetch={false} className={s.return}>
              NEON.BW <ArrowUpRight size={15} aria-hidden />
            </Link>
          </nav>
        </header>
        <div id="film" className={s.headline}>
          <div className={s.label}>Tübingen · Westpark</div>
          <h1 id="westpark-title">
            Wohnen
            <br />
            im Grünen.
          </h1>
          <p>Drei Häuser, 48 Wohnungen und ein gemeinsamer Garten mitten im Quartier.</p>
          <div className={s.introActions}>
            <Launchfilm project="west" captions inquiry="/westpark#kontakt-formular" triggerClass={s.play}>
              <span>
                <Play fill="currentColor" strokeWidth={0} size={17} aria-hidden />
              </span>
              Film mit Ton <small>{filme.west.length}</small>
            </Launchfilm>
            <a href="#wohnungen" className={s.line}>
              Wohnung finden <ArrowDown size={18} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section className={s.garden} id="quartier">
        <div>
          <p className={s.label}>Das Quartier</p>
          <h2>
            Ein Garten für
            <br />
            drei Häuser.
          </h2>
          <p>
            Zwischen den Klinkerfassaden schlängelt sich ein Weg durch Gräser und alte Bäume. Er führt von den
            Hauseingängen zu den Bänken in der Mitte des Gartens.
          </p>
          <p>
            Von der eigenen Loggia aus blicken Sie ins Grüne. Im Erdgeschoss schließen die Terrassen direkt an
            den Garten an.
          </p>
        </div>
        <figure>
          <NearPhoto
            distance={0}
            name="wp-garten"
            alt="Sitzplatz an der Wiese zwischen den Häusern"
            sizes="(max-width:760px) 100vw, 46vw"
          />
        </figure>
      </section>
      <Finder />

      <section className={s.sample} id="musterwohnung">
        <figure>
          <NearPhoto
            name="wp-wohnen"
            alt="Wohnzimmer von A.05 mit Blick durch die Loggia in den Hof"
            sizes="(max-width:760px) 100vw, 56vw"
          />
          <Tour project="west" />
        </figure>
        <div>
          <p className={s.label}>Musterwohnung A.05</p>
          <h2>
            Mit Blick
            <br />
            ins Grüne.
          </h2>
          <p>
            Vom Esstisch bis zur Loggia zieht sich der Wohnraum durch das erste Obergeschoss. Sehen Sie sich
            in der Zwei&shy;zimmer&shy;wohnung um und wechseln Sie den Standort im Haus.
          </p>
        </div>
      </section>
      <footer className={s.footer}>
        <a className={s.brand} href="#start">
          <Signet />
          Westpark
        </a>
        <p>
          Architekturvisualisierung, Film und Projektwebsite von{' '}
          <Link href="/" prefetch={false}>
            NEON BW
          </Link>
          .
          <br />
          <a href="/impressum">Impressum</a> · <a href="/datenschutz">Datenschutz</a>
        </p>
        <a href="/webdesign" className={s.line}>
          Zum Webdesign <ArrowUpRight size={18} aria-hidden />
        </a>
      </footer>
    </article>
  )
}
