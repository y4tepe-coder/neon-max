import Link from 'next/link'
import type { Metadata, Viewport } from 'next'
import { ArrowLeft, ArrowUp, ArrowUpRight } from 'lucide-react'
import { origin, pageMeta } from '@/lib/search'
import SearchData from '@/components/studio/SearchData'
import Beginn from '@/components/rundgang/Beginn'
import Sequence from './Sequence'
import Rooms from './Rooms'
import s from './Villa.module.css'

const name = 'Villa am Obstgarten'
const title = name + ' – Architekturfilm und 3D-Rundgang'
const description =
  'Die Villa am Obstgarten vom ersten Morgenlicht bis zum Abend. Erkunden Sie den Entwurf im Film und betreten Sie die Räume im interaktiven 3D-Modell.'
export const metadata: Metadata = pageMeta('/villa-am-obstgarten', title, description)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1b1c18',
}

export default function Page() {
  return (
    <article className={s.villa}>
      <SearchData
        page={['/villa-am-obstgarten', name]}
        parent={['/3d-visualisierung', '3D-Visualisierung']}
        main={{
          '@type': 'CreativeWork',
          name,
          description,
          image: origin + '/atelier/film/obstgarten-quer.webp',
          creator: { '@id': 'https://neon-bw.de/#organization' },
        }}
      />
      <Sequence />
      <Rooms />
      <section className={s.visit} id="simulation" aria-labelledby="besuch">
        <div>
          <p className={s.kicker}>Interaktives Modell</p>
          <h2 id="besuch">Treten Sie ein.</h2>
          <p>
            Gehen Sie durch das Haus, wechseln Sie in den Grundriss oder stellen Sie die Uhrzeit für den
            Sonnenstand ein.
          </p>
          <div className={s.actions}>
            <Beginn project="villa" className={s.enter} />
            <a href="/3d-visualisierung">
              Zur Planung <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
        </div>
      </section>
      <footer className={s.foot}>
        <Link prefetch={false} href="/projekte">
          <ArrowLeft size={17} aria-hidden /> NEON BW
        </Link>
        <a href="/kontakt?thema=3d">Projekt anfragen</a>
        <a href="/impressum">Impressum</a>
        <a href="/datenschutz">Datenschutz</a>
        <a href="#villa" aria-label="Zum Seitenanfang">
          <ArrowUp size={21} aria-hidden />
        </a>
      </footer>
    </article>
  )
}
