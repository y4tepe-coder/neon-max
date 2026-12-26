import { ArrowUpRight } from 'lucide-react'
import { services } from './services'
import NearPhoto from './NearPhoto'
import s from './Services.module.css'

export function Services({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  const Name = standalone ? 'h2' : 'h3'
  return (
    <section
      className={s.section}
      data-page={standalone}
      id={standalone ? 'leistungen' : 'angebot-im-ueberblick'}
      aria-labelledby="l-title"
    >
      <div className={s.inner}>
        <div className={s.heading}>
          <Heading id="l-title">
            Leistungen<span>.</span>
          </Heading>
          {standalone && (
            <a href="#preise">
              Preise ansehen <ArrowUpRight size={19} aria-hidden />
            </a>
          )}
        </div>
        <div className={s.cards}>
          {services.map((item, index) => (
            <a className={s.item} key={item.href} href={item.href}>
              {index === 0 ? (
                <div className={s.image}>
                  <NearPhoto
                    name={item.image}
                    optimized
                    alt="Essplatz des Doppelhauses im Remstal im Abendlicht"
                    distance={0}
                    sizes="(max-width: 740px) 90vw, 52vw"
                    eager={standalone}
                  />
                </div>
              ) : (
                <div className={s.screen}>
                  <div className={s.desktop}>
                    <NearPhoto
                      name="seite-west-desktop"
                      optimized
                      alt="Projektwebsite Westpark mit dem begrünten Innenhof"
                      distance={0}
                      sizes="(max-width:740px) 72vw, 32vw"
                      eager={standalone}
                      fetchPriority="auto"
                    />
                  </div>
                  <div className={s.phone}>
                    <NearPhoto
                      name="seite-west-mobil"
                      optimized
                      alt=""
                      distance={0}
                      sizes="(max-width:740px) 13vw, 6vw"
                      eager={standalone}
                      fetchPriority="low"
                    />
                  </div>
                </div>
              )}
              <div className={s.copy}>
                <Name>{item.title}</Name>
                <p>{standalone ? item.detail : item.intro}</p>
                {standalone && (
                  <ul>
                    {item.options.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                )}
                <span className={s.more}>
                  Mehr erfahren <ArrowUpRight size={18} strokeWidth={1.9} aria-hidden />
                </span>
              </div>
            </a>
          ))}
        </div>
        {!standalone && (
          <a className={s.projects} href="/projekte">
            <span className={s.fan} aria-hidden>
              {['vo-fassade', 'wp-hof', 'rem-haus', 'envt-desktop'].map((name) => (
                <span key={name}>
                  <NearPhoto name={name} optimized alt="" sizes="90px" distance={0} />
                </span>
              ))}
            </span>
            <span>Alle Projekte ansehen</span>
            <ArrowUpRight size={26} strokeWidth={1.7} aria-hidden />
          </a>
        )}
      </div>
    </section>
  )
}
