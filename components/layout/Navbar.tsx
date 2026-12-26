'use client'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import WhiteContactOrbitButton from '@/components/ui/microkit-white-contact-orbit-button'
import s from './Chrome.module.css'
import ServiceMenu from './ServiceMenu'

const links = [
  ['/leistungen', 'Leistungen'],
  ['/projekte', 'Projekte'],
]
export function Wordmark() {
  return (
    <Link href="/" prefetch={false} className={s.logo} aria-label="NEON BW – Startseite">
      NEON<span>.BW</span>
    </Link>
  )
}
export default function Navbar() {
  const path = usePathname()
  const inline = [
    '/',
    '/leistungen',
    '/projekte',
    '/architekturvisualisierung',
    '/webdesign',
    '/ueber-neon-bw',
    '/kontakt',
    '/3d-visualisierung',
    '/westpark',
    '/doppelhaus',
    '/faq',
  ].includes(path)
  const contact = inline ? '#kontakt-formular' : path === '/galerie' ? '/kontakt?thema=3d' : '/kontakt'
  const [open, show] = useState(false)
  const [compact, set] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const light = [
    '/',
    '/webdesign',
    '/3d-visualisierung',
    '/westpark',
    '/doppelhaus',
    '/galerie',
    '/faq',
    '/termin',
  ].includes(path)
  useEffect(() => {
    function update() {
      set(scrollY > 30)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    const mq = matchMedia('(min-width: 901px)')
    const resized = () => {
      if (mq.matches) dialog.current?.close()
    }
    mq.addEventListener('change', resized)
    return () => {
      window.removeEventListener('scroll', update)
      mq.removeEventListener('change', resized)
    }
  }, [])
  function close() {
    dialog.current?.close()
    show(false)
  }
  const nav = (mobile = false) =>
    links.map(([href, title]) =>
      title === 'Leistungen' ? (
        <ServiceMenu key={href} mobile={mobile} dialogOpen={mobile && open} follow={close} path={path} />
      ) : (
        <a key={href} href={href} onClick={close} aria-current={path === href ? 'page' : undefined}>
          {title}
        </a>
      ),
    )
  return (
    <header
      className={s.header}
      data-web={path === '/webdesign'}
      data-solid={compact || !light}
      data-small={compact}
    >
      <div className={s.bar}>
        <Wordmark />
        <nav className={s.nav} aria-label="Hauptnavigation">
          {nav()}
        </nav>
        <div className={s.right}>
          <WhiteContactOrbitButton href={contact} className={s.orbit} />
          <button
            ref={opener}
            className={s.burger}
            type="button"
            onClick={() => {
              if (dialog.current && !dialog.current.open) {
                dialog.current.showModal()
                show(true)
              }
            }}
            aria-label="Menü öffnen"
            aria-controls="seitenmenue"
            aria-expanded={open}
          >
            <Menu size={25} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>
      <dialog
        className={s.menu}
        id="seitenmenue"
        aria-label="Navigation"
        ref={dialog}
        onClose={() => {
          show(false)
          opener.current?.focus({ preventScroll: true })
        }}
      >
        <div className={s.bar}>
          <Link
            className={s.logo}
            href="/"
            prefetch={false}
            onClick={close}
            aria-label="NEON BW – Startseite"
          >
            NEON<span>.BW</span>
          </Link>
          <button className={s.burger} aria-label="Menü schließen" onClick={close}>
            <X />
          </button>
        </div>
        <nav aria-label="Mobile Navigation">
          {nav(true)}
          <a href={contact} onClick={close}>
            Kontakt <ArrowUpRight aria-hidden />
          </a>
        </nav>
      </dialog>
    </header>
  )
}
