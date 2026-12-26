'use client'
import Link from 'next/link'
import { Wordmark } from './Navbar'
import { ArrowUp } from 'lucide-react'
import s from './Chrome.module.css'
export default function Footer() {
  return (
    <footer className={s.footer} data-nav-theme="dark">
      <div className={s.footmain}>
        <div>
          <Wordmark />
          <p>
            Architekturvisualisierung &amp; Webdesign
            <br />
            Leinfelden-Echterdingen bei Stuttgart
          </p>
        </div>
        <nav aria-label="Projekte im Überblick">
          <strong>Entdecken</strong>
          <a href="/projekte">Alle Projekte</a>
          <a href="/villa-am-obstgarten">Villa am Obstgarten</a>
          <a href="/westpark">Westpark</a>
          <a href="/doppelhaus">Doppelhaus im Remstal</a>
          <a href="/galerie">Galerie</a>
        </nav>
        <nav aria-label="Studio">
          <strong>Studio</strong>
          <a href="/leistungen">Leistungen</a>
          <a href="/architekturvisualisierung">3D-Visualisierung</a>
          <a href="/webdesign">Webdesign</a>
          <Link href="/ueber-neon-bw" prefetch={false}>
            Über NEON BW
          </Link>
          <a href="/leistungen#preise">Preise</a>
          <a href="/faq">Häufige Fragen</a>
          <a href="/kundenportal">Kundenportal</a>
        </nav>
        <nav aria-label="Kontakt">
          <strong>Kontakt</strong>
          <a href="/kontakt">Nachricht schreiben</a>
          <a href="/termin">Telefonat buchen</a>
        </nav>
        <a href="#hauptinhalt" className={s.back} aria-label="Zum Seitenanfang">
          <ArrowUp size={20} />
        </a>
      </div>
      <div className={s.footbase}>
        <span>© {new Date().getFullYear()} NEON BW</span>
        <a href="/impressum">Impressum</a>
        <a href="/datenschutz">Datenschutz</a>
      </div>
    </footer>
  )
}
