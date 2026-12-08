import Link from 'next/link'
import { CalendarDays, Mail, MapPin } from 'lucide-react'

const footerLinks = [
  {
    title: 'Leistungen',
    links: [
      { href: '/#websites', label: 'Neue Website' },
      { href: '/#neuer-auftritt', label: 'Website erneuern' },
      { href: '/#kontaktwege', label: 'Kontakt und Termine' },
      { href: '/automationen', label: 'Automationen' },
    ],
  },
  {
    title: 'NEON BW',
    links: [
      { href: '/#ueber-neon', label: 'Über NEON BW' },
      { href: '/#ablauf', label: 'Ablauf' },
      { href: '/faq', label: 'Häufige Fragen' },
      { href: '/kundenportal', label: 'Kundenportal' },
    ],
  },
]

export default function Footer() {
  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-[#0A0A0A] text-off-white">
      <div data-nav-theme="light" className="border-t border-text-dark/10 bg-off-white px-4 py-[clamp(2rem,4vw,5rem)] text-text-dark sm:px-8 [container-type:inline-size]">
        <p className="text-center text-[7.5cqw] font-bold leading-[1.06] tracking-[-0.055em]">
          Gemacht mit <span className="underline decoration-neon decoration-[.12em] underline-offset-[.08em] [text-decoration-skip-ink:none]">Herz</span> im{' '}
          <span className="whitespace-nowrap">Ländle<span aria-hidden="true" className="ml-[.065em] inline-block size-[.29em] rounded-full bg-[#f7c62a] align-baseline" /></span>
        </p>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-6">
            <Link href="/" className="inline-flex items-baseline gap-0.5" aria-label="NEON BW – Startseite">
              <span className="text-3xl font-extrabold tracking-tight">NEON</span>
              <span className="text-3xl font-extrabold tracking-tight text-neon">.BW</span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/55">
              Webdesign für Gründer, Freelancer und Betriebe in der Region Stuttgart.
            </p>
            <ul className="mt-5 flex flex-col gap-0.5 text-[15px]">
              <li><Link href="/#kontakt-telefon" className="inline-flex min-h-11 items-center gap-3 text-white/75 transition-colors hover:text-neon"><CalendarDays size={16} aria-hidden="true" /> Telefonat buchen</Link></li>
              <li><Link href="/#kontakt-formular" className="inline-flex min-h-11 items-center gap-3 text-white/75 transition-colors hover:text-neon"><Mail size={16} aria-hidden="true" /> Nachricht schreiben</Link></li>
              <li className="inline-flex min-h-11 items-center gap-3 text-white/70"><MapPin size={16} aria-hidden="true" /> Leinfelden-Echterdingen, Region Stuttgart</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 md:col-span-6">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">{group.title}</p>
                <ul className="mt-3 flex flex-col gap-0.5">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex min-h-11 items-center text-[15px] text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4 text-sm sm:px-8">
          <p className="text-white/60">© {new Date().getFullYear()} NEON BW Webdesign</p>
          <nav aria-label="Rechtliches" className="flex flex-wrap gap-x-5 text-white/75">
            <Link href="/impressum" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">Impressum</Link>
            <Link href="/datenschutz" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">Datenschutz</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
