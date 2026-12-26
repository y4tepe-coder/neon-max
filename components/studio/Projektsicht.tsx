import { ArrowUpRight, Play } from 'lucide-react'
import type { Projekt } from '@/components/rundgang/typen'
import Beginn from '@/components/rundgang/Beginn'
import Tour from '@/components/panorama/Tour'
import Launchfilm from '@/components/raum/Launchfilm'
import Verwandlung from '@/components/raum/Verwandlung'
import { launchFilm } from '@/lib/launchfilm'
import { filme } from '@/lib/filme'
import Cover from './Cover'
import NearPhoto from './NearPhoto'
import { katalog } from './projekte'
import s from './Projektsicht.module.css'

export default function Projektsicht({ project }: { project: Projekt }) {
  const current = katalog[project],
    next = katalog[current.next]
  const villa = project === 'villa',
    west = project === 'west'
  const film = launchFilm(project)
  return (
    <article className={s.project} data-project={project} id={villa ? 'villa' : project}>
      <section className={s.cover} aria-labelledby="projektname" id="simulation" data-nav-theme="dark">
        <Cover project={project} alt={current.alt} />
        <div className={s.content}>
          <div>
            <p className={s.meta}>{west ? 'Wohnen im Grünen · Tübingen' : villa ? current.title : current.context}</p>
            <h1 id="projektname">{villa ? current.caption : current.title}</h1>
            <p className={s.lead}>{current.lead}</p>
            <div className={s.main} id="besichtigung">
              <Beginn project={project} />
              {west && film && (
                <div id="film" className={s.previewFilm}>
                  <Launchfilm
                    project="west"
                    captions={film === 'film-cc'}
                    inquiry="#kontakt-formular"
                    triggerClass={s.watch}
                  >
                    <Play size={15} fill="currentColor" aria-hidden /> Film mit Ton{' '}
                    <small>{filme.west.length}</small>
                  </Launchfilm>
                </div>
              )}
            </div>
          </div>
          <p className={s.side}>
            {current.category}
            <br />
            <span>{current.caption}</span>
          </p>
        </div>
      </section>
      {!villa && (
        <section className={s.info} id="entdecken">
          <div>
            <p className={s.meta}>{west ? 'Wohnungsfinder' : 'Rundgang'}</p>
            <h2>{current.heading}</h2>
            <p>{current.body}</p>
            <small>
              {west
                ? 'Wohnungsfinder von NEON BW. Verfügbarkeiten sind Beispieldaten.'
                : '3D-Modell, Rundgang und Film von NEON BW.'}
            </small>
            <a className={s.link} href={west ? '/westpark/wohnen' : '/galerie?projekt=' + project}>
              {west ? 'Projektwebsite öffnen' : 'Bilder ansehen'} <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
          <figure id="panorama">
            <div className={s.preview}>
              <NearPhoto name={current.still} alt={current.stillAlt} sizes="(max-width:760px) 94vw, 52vw" />
              <Tour project={project} />
            </div>
            <figcaption>
              {west ? 'Haus A · Wohnung A.05 · 60 m²' : 'Haus A · Wohnbereich im Erdgeschoss'}
            </figcaption>
          </figure>
        </section>
      )}
      {villa && (
        <div id="entdecken">
          <Verwandlung />
        </div>
      )}
      {!west && (
        <section className={s.film} id="film" aria-labelledby="filmname">
          <NearPhoto name={current.feature} alt={current.featureAlt} />
          <div>
            <p className={s.meta}>{film ? 'Projektfilm' : 'Galerie'}</p>
            <h2 id="filmname">{film ? current.subhead : 'Weitere Ansichten.'}</h2>
            {film && <p>{current.subline}</p>}
            {film ? (
              <Launchfilm
                project={project}
                captions={film === 'film-cc'}
                inquiry="#kontakt-formular"
                triggerClass={s.play}
              >
                <span>
                  <Play size={16} strokeWidth={1.3} fill="currentColor" aria-hidden />
                </span>
                Film ansehen <small>{filme[project].length}</small>
              </Launchfilm>
            ) : (
              <a className={s.link} href={'/galerie?projekt=' + project}>
                Zur Bildergalerie <ArrowUpRight size={17} aria-hidden />
              </a>
            )}
          </div>
        </section>
      )}
      <section id="weitergeben" className={s.follow}>
        <p className={s.meta}>Nächstes Projekt</p>
        <a href={next.link}>
          {next.title}
          <ArrowUpRight strokeWidth={1.35} aria-hidden />
        </a>
      </section>
    </article>
  )
}
