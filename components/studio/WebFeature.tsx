'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Maximize2, Monitor, Smartphone, X } from 'lucide-react'
import Photo from './Photo'
import s from './WebFeature.module.css'

const websites = [
  {
    key: 'envt',
    name: 'EnVT Energieberatung',
    url: 'https://envt.de/',
    image: 'envt',
  },
  {
    key: 'westpark',
    name: 'Wohnprojekt Westpark',
    url: '/westpark/wohnen',
    image: 'seite-west',
  },
  {
    key: 'villa',
    name: 'Villa am Obstgarten',
    url: '/villa-am-obstgarten',
    image: 'seite-obst',
  },
]

type Website = (typeof websites)[number]

function newTab(site: Website) {
  return site.key === 'envt' ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

export default function WebFeature() {
  const [site, setSite] = useState<Website>()
  const [mobile, setMobile] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    function sync() {
      const selection = websites.find(({ key }) => '#' + key === location.hash)
      setSite(selection)
      if (selection) {
        setMobile(window.matchMedia('(max-width: 640px)').matches)
        opener.current = document.querySelector('#' + selection.key + ' button')
      }
    }
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  useEffect(() => {
    const el = modal.current
    if (site && el && !el.open) el.showModal()
    if (!site && el?.open) el.close()
  }, [site])

  function choose(example: Website, button: HTMLButtonElement) {
    opener.current = button
    setMobile(window.matchMedia('(max-width: 640px)').matches)
    setSite(example)
    history.pushState({ webPreview: true }, '', '#' + example.key)
  }

  function close() {
    if (history.state?.webPreview) history.back()
    else {
      history.replaceState(null, '', location.pathname + location.search)
      setSite(undefined)
    }
  }

  return (
    <>
      <section id="start" className={s.web} aria-labelledby="web-title" data-nav-theme="dark">
        <div className={s.horizon} aria-hidden />
        <div className={s.layout}>
          <div className={s.intro}>
            <h1 id="web-title">
              Webdesign für <br />
              mehr Anfragen<span>.</span>
            </h1>
            <p>
              Ich gestalte Websites für Unternehmen und Wohnprojekte. Ihre Kunden können direkt anfragen oder
              einen Termin buchen.
            </p>
            <a href="#webprojekte">
              Webprojekte ansehen <ArrowDown size={18} aria-hidden />
            </a>
          </div>
          <DeviceStudy />
        </div>
      </section>

      <section id="webprojekte" className={s.gallery} aria-labelledby="examples">
        <h2 id="examples">Webprojekte.</h2>
        <div className={s.grid} role="group" aria-label="Webprojekte">
          {websites.map((example) => (
            <article id={example.key} key={example.key}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={example.name + ' in der Vorschau ansehen'}
                onClick={(event) => choose(example, event.currentTarget)}
              >
                <Photo
                  name={example.image + '-desktop'}
                  alt={'Startseite von ' + example.name}
                  optimized
                  sizes="(max-width: 720px) 43vw, (max-width: 1490px) 29vw, 425px"
                />
                <span>
                  <Maximize2 aria-hidden size={18} />
                </span>
              </button>
              <div>
                <h3>{example.name}</h3>
                <a href={example.url} {...newTab(example)}>
                  Website öffnen<span className="sr-only"> – {example.name}</span>
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <dialog
        className={s.viewer}
        ref={modal}
        aria-label={'Website-Vorschau ' + (site?.name ?? '')}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        onClose={() => opener.current?.focus({ preventScroll: true })}
      >
        {site && (
          <>
            <div className={s.toolbar}>
              <div role="group" aria-label="Bildschirmgröße">
                <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>
                  <Monitor size={18} aria-hidden /> Desktop
                </button>
                <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>
                  <Smartphone size={17} aria-hidden /> Mobil
                </button>
              </div>
              <button type="button" aria-label="Vorschau schließen" onClick={close}>
                <X size={22} aria-hidden />
              </button>
            </div>
            <a className={s.screen} href={site.url} {...newTab(site)} tabIndex={-1}>
              <Photo
                key={site.key + mobile}
                name={site.image + (mobile ? '-mobil' : '-desktop')}
                alt={site.name + ', ' + (mobile ? 'Mobilansicht' : 'Desktopansicht')}
                eager
                optimized
                sizes={mobile ? '(max-width: 610px) 90vw, 510px' : '(max-width: 1440px) 94vw, 1330px'}
              />
            </a>
            <div className={s.caption}>
              <span>{site.name}</span>
              <a href={site.url} {...newTab(site)}>
                Website öffnen <ArrowUpRight size={17} aria-hidden />
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}

// Both screens share one illustration, recomposed for the narrower frame.
function DeviceStudy() {
  return (
    <svg className={s.study} viewBox="0 0 700 480" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="web-glass" x2=".9" y2="1">
          <stop stopColor="#afb6b8" />
          <stop offset=".28" stopColor="#51575b" />
          <stop offset=".62" stopColor="#292d30" />
          <stop offset="1" stopColor="#0d1013" />
        </linearGradient>
        <linearGradient id="web-edge" x1=".1" x2=".66" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".27" stopColor="#52595a" />
          <stop offset=".53" stopColor="#c6cac9" />
          <stop offset=".83" stopColor="#45484c" />
          <stop offset="1" stopColor="#a0a8a8" />
        </linearGradient>
        <linearGradient id="web-metal" x1="0" y1=".52" x2="1" y2=".15">
          <stop stopColor="#363e41" />
          <stop offset=".16" stopColor="#a9afad" />
          <stop offset=".3" stopColor="#f9faf3" />
          <stop offset=".51" stopColor="#868c8f" />
          <stop offset=".75" stopColor="#252e30" />
          <stop offset="1" stopColor="#8a9698" />
        </linearGradient>
        <linearGradient id="web-paper" x2=".88" y2="1">
          <stop stopColor="#fdfcf7" />
          <stop offset=".62" stopColor="#e9e9e2" />
          <stop offset="1" stopColor="#b9c0bc" />
        </linearGradient>
        <path id="web-arch" d="M0 310V113a113 113 0 1 1 226 0v197h-24V113a89 89 0 0 0-178 0v197Z" />
        <g id="web-facade">
          {Array.from({ length: 19 }, (_, i) => (
            <use
              key={i}
              href="#web-arch"
              x={112 - 6 * i}
              y={3 * i}
              fill={i === 9 ? 'var(--neon)' : 'url(#web-metal)'}
              stroke="#121817"
              strokeWidth="1.4"
            />
          ))}
          <use href="#web-arch" y="57" fill="url(#web-paper)" stroke="#ffffff" />
        </g>
        <clipPath id="web-monitor">
          <rect x="8" y="41" width="578" height="326" rx="11" />
        </clipPath>
        <clipPath id="web-mobile">
          <rect x="7" y="7" width="146" height="300" rx="21" />
        </clipPath>
      </defs>
      <g transform="translate(17 58) rotate(-4 297 187)">
        <rect
          width="594"
          height="375"
          rx="18"
          fill="url(#web-glass)"
          stroke="url(#web-edge)"
          strokeWidth="2"
        />
        <g fill="#fff" opacity=".7">
          <circle cx="22" cy="21" r="4" />
          <circle cx="35" cy="21" r="4" />
          <circle cx="48" cy="21" r="4" />
          <path
            d="m73 17 -4 4 4 4m12-8 4 4-4 4m474-4h10m-5-5v10"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
          />
        </g>
        <rect x="162" y="10" width="270" height="22" rx="8" fill="#161b1d" fillOpacity=".42" />
        <text x="297" y="25" fontSize="12" textAnchor="middle" fill="#fff">
          neon-bw.de
        </text>
        <g clipPath="url(#web-monitor)" fill="#131816">
          <rect x="8" y="41" width="578" height="326" fill="url(#web-paper)" />
          <text x="38" y="80" fontWeight="820" fontSize="18" letterSpacing="-.9">
            NEON BW
          </text>
          <path d="M38 100H553" stroke="#141918" opacity=".18" />
          <g fontSize="12" fontWeight="540">
            <text x="368" y="79">
              Projekte
            </text>
            <text x="445" y="79">
              Studio
            </text>
            <text x="508" y="79">
              Kontakt
            </text>
          </g>
          <use href="#web-facade" transform="translate(254 122)" />
          <g fontSize="73" letterSpacing="-4.5" fontWeight="510">
            <text x="34" y="205">
              Form
            </text>
            <text x="34" y="271">
              &amp; Licht.
            </text>
          </g>
          <path d="M39 322h140" stroke="#141918" opacity=".22" />
          <path d="M39 322h54" stroke="#141918" strokeWidth="3" />
        </g>
      </g>
      <g transform="translate(510 144) rotate(7 80 157)">
        <g className={s.handset}>
          <rect width="160" height="314" rx="27" fill="#080a0b" stroke="url(#web-edge)" strokeWidth="3" />
          <g clipPath="url(#web-mobile)" fill="#f6f6f2">
            <rect x="7" y="7" width="146" height="300" fill="url(#web-glass)" />
            <rect x="7" y="7" width="146" height="300" fill="#06090b" opacity=".68" />
            <rect x="56" y="12" width="48" height="12" rx="6" fill="#070809" />
            <text x="20" y="51" fontWeight="800" fontSize="12" letterSpacing="-.5">
              NEON BW
            </text>
            <path d="M124 44h15M124 49h15" stroke="white" strokeWidth="1.3" />
            <g fontSize="38" letterSpacing="-2.4" fontWeight="500">
              <text x="18" y="102">
                Form
              </text>
              <text x="18" y="136">
                &amp; Licht.
              </text>
            </g>
            <use href="#web-facade" transform="translate(10 157) scale(.51)" />
            <rect x="54" y="297" width="52" height="3" rx="1.5" />
          </g>
        </g>
      </g>
    </svg>
  )
}
