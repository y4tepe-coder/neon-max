import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Seite nicht gefunden',
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
}

export default function NotFound() {
  return (
    <section data-nav-theme="light" aria-labelledby="not-found-title" className="studio-wrap pb-20 pt-32 sm:pb-28 sm:pt-40">
      <p className="studio-label">Fehler 404</p>
      <h1 id="not-found-title" className="studio-title mt-5 text-balance">Diese Seite gibt es hier nicht.</h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-text-muted">Vielleicht hat sich der Link geändert. Auf der Startseite finden Sie meine Leistungen und den Kontakt.</p>
      <Link href="/" className="studio-link mt-7">Zur Startseite <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>
  )
}
