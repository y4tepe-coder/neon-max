'use client'

import { Eye, MapPin, MessagesSquare, Smartphone, ShieldCheck } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/premium/Reveal'

const reasons = [
  { icon: MessagesSquare, title: 'Direkt mit mir', text: 'Ein Ansprechpartner vom ersten Gespräch bis zum Livegang – Sie wissen immer, mit wem Sie sprechen.' },
  { icon: Eye, title: 'Erst sehen, dann entscheiden', text: 'Sie bekommen eine Vorschau und können Änderungen besprechen. Online geht nur, was Sie freigegeben haben.' },
  { icon: Smartphone, title: 'Für Handy und Computer', text: 'Ihre Website bleibt auf jedem Bildschirm gut lesbar – dort, wo Ihre Kundschaft sucht.' },
  { icon: ShieldCheck, title: 'Rechtliches mitgedacht', text: 'Impressum, Datenschutzerklärung und Kontaktformular richten wir von Anfang an passend ein.' },
]

export default function FounderSection() {
  return (
    <section id="ueber-neon" className="relative overflow-hidden bg-warm-gray py-24 md:py-32" aria-labelledby="founder-heading">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Über NEON BW</Eyebrow>
          <h2 id="founder-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl">
            Persönlich. Lokal. Ohne Umwege.
          </h2>
          <figure className="mt-10 rounded-[28px] bg-text-dark p-7 text-off-white shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:p-8">
            <blockquote className="text-pretty text-lg leading-relaxed text-white/85 md:text-xl">
              „Bei NEON BW sprechen Sie direkt mit mir. Gemeinsam schauen wir, was Ihre Kundinnen und Kunden auf Ihrer Website finden sollen. Sie sehen den Entwurf, bevor etwas online geht.“
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-neon text-lg font-bold text-text-dark ring-4 ring-neon/20">YT</span>
              <span className="flex flex-col">
                <span className="text-base font-semibold">Yasin Tepe</span>
                <span className="text-sm text-white/55">Gründer, NEON BW</span>
              </span>
              <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/70 sm:inline-flex">
                <MapPin size={13} className="text-neon" aria-hidden="true" /> Leinfelden-Echterdingen
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:pt-24">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.07} className="group rounded-[24px] border border-text-dark/[0.07] bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgba(0,0,0,.4)] sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-text-dark text-neon transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-text-dark">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
