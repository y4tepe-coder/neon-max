import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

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
      { href: '/#projekte', label: 'Projekt' },
      { href: '/faq', label: 'Häufige Fragen' },
      { href: '/kontakt', label: 'Kontakt' },
      { href: '/kundenportal', label: 'Kundenportal' },
    ],
  },
  {
    title: 'Rechtliches',
    links: [
      { href: '/impressum', label: 'Impressum' },
      { href: '/datenschutz', label: 'Datenschutz' },
    ],
  },
]

export default function Footer() {
  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-[#0A0A0A] text-off-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-baseline gap-0.5" aria-label="NEON BW – Startseite">
              <span className="text-3xl font-extrabold tracking-tight">NEON</span>
              <span className="text-3xl font-extrabold tracking-tight text-neon">.BW</span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/55">
              Websites für Gründer, Freelancer und Selbstständige. Und Automationen, wenn sie Zeit sparen.
            </p>
            <ul className="mt-8 flex flex-col gap-3 text-[15px]">
              <li><a href="tel:+4917620170133" className="inline-flex items-center gap-3 text-white/70 transition-colors hover:text-neon"><Phone size={16} aria-hidden="true" /> +49 176 20 17 01 33</a></li>
              <li><a href="mailto:y4tepe@gmail.com" className="inline-flex items-center gap-3 text-white/70 transition-colors hover:text-neon"><Mail size={16} aria-hidden="true" /> y4tepe@gmail.com</a></li>
              <li className="inline-flex items-center gap-3 text-white/70"><MapPin size={16} aria-hidden="true" /> Leinfelden-Echterdingen, Region Stuttgart</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/35">{group.title}</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[15px] text-white/65 transition-colors hover:text-white">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.08] py-10">
          <p className="select-none text-balance text-[clamp(2.4rem,8vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-white/[0.92]">
            Gemacht mit <span className="text-neon">Herz</span> im Ländle.
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.08] py-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NEON BW Webdesign</p>
          <Link href="/kontakt" className="inline-flex items-center gap-1.5 text-white/60 hover:text-neon">
            Projekt anfragen <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
