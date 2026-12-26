import type { ReactNode } from 'react'
import { ArrowUpRight, Images, Monitor, MonitorSmartphone, Play, Rotate3d } from 'lucide-react'
import { launchFilm } from '@/lib/launchfilm'
import type { Projekt } from '../rundgang/typen'
import { katalog, reihenfolge } from './projekte'
import Photo from './Photo'
import s from './ProjectIndex.module.css'

const websites: Partial<Record<Projekt, string>> = {
  villa: '/villa-am-obstgarten',
  west: '/westpark/wohnen',
}

type WorkProps = {
  project: Projekt | 'envt'
  title: string
  image: string
  alt: string
  href: string
  action: string
  children: ReactNode
}

function Work({ project, title, image, alt, href, action, children }: WorkProps) {
  const id = { villa: 'villa', west: 'westpark', doppel: 'doppelhaus', envt: 'envt' }[project]
  const external = project === 'envt'
  return (
    <article id={id} data-project={project} aria-labelledby={id + '-title'}>
      <a
        className={s.cover}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <Photo
          name={image}
          alt={alt}
          optimized
          eager={project === 'villa' || project === 'west'}
          sizes="(max-width: 760px) 90vw, (max-width: 1600px) 44vw, 710px"
        />
        <div className={s.caption}>
          <div>
            <h2 id={id + '-title'}>{title}</h2>
            <span>
              {action}
              {external && <span className="sr-only"> (neuer Tab)</span>}
            </span>
          </div>
          <ArrowUpRight aria-hidden strokeWidth={1.65} />
        </div>
      </a>
      <div className={s.links}>{children}</div>
    </article>
  )
}

export default function ProjectIndex() {
  return (
    <section id="projekte" className={s.paper} aria-labelledby="p-title">
      <div className={s.head}>
        <h1 id="p-title">Projekte.</h1>
        <a href="/galerie">
          Bildergalerie <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
      <div className={s.works}>
        {reihenfolge.map((project) => {
          const { title, link, hero, alt } = katalog[project]
          const site = websites[project]
          const villa = project === 'villa'
          return (
            <Work
              key={project}
              project={project}
              title={title}
              image={villa ? 'vo-fassade' : hero}
              alt={villa ? 'Gartenfassade der Villa mit Terrasse in der Abendsonne' : alt}
              href={link}
              action={project === 'west' ? '3D-Wohnungsfinder' : '3D-Rundgang'}
            >
              {site && (
                <a href={site} aria-label={'Projektwebsite – ' + title}>
                  <Monitor aria-hidden /> Projektwebsite
                </a>
              )}
              {launchFilm(project) && (
                <a href={link + '#film'} aria-label={'Film – ' + title}>
                  <Play aria-hidden /> Film
                </a>
              )}
              <a href={'/galerie?projekt=' + project} aria-label={'Bilder – ' + title}>
                <Images aria-hidden /> Bilder
              </a>
              {!villa && (
                <a href={link + '#panorama'} aria-label={'360°-Tour – ' + title}>
                  <Rotate3d aria-hidden /> 360°-Tour
                </a>
              )}
            </Work>
          )
        })}
        <Work
          project="envt"
          title="EnVT Energieberatung"
          image="envt-desktop"
          alt="Startseite der Energieberatung EnVT"
          href="https://envt.de/"
          action="Website öffnen"
        >
          <a href="/webdesign#envt">
            <MonitorSmartphone aria-hidden /> Vorschau für Desktop und Mobil
          </a>
        </Work>
      </div>
    </section>
  )
}
