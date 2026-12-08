'use client'

import { Eye, MapPin, MessagesSquare, Smartphone } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/premium/Reveal'

const reasons = [
  { icon: MessagesSquare, title: 'Direkt mit mir' },
  { icon: Eye, title: 'Erst sehen, dann online' },
  { icon: Smartphone, title: 'Für Handy und Computer' },
]

export default function FounderSection() {
  return (
    <section id="ueber-neon" className="relative overflow-hidden bg-warm-gray py-24 md:py-32" aria-labelledby="founder-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <Eyebrow>Über NEON BW</Eyebrow>
          <h2 id="founder-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl md:text-6xl">
            Persönlich. Lokal. <span className="text-text-dark/40">Ohne Umwege.</span>
          </h2>
          <figure className="mt-10 flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-text-dark text-lg font-bold text-neon ring-4 ring-neon/40">YT</span>
            <figcaption className="flex flex-col">
              <span className="text-base font-semibold text-text-dark">Yasin Tepe</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-text-muted">
                <MapPin size={13} aria-hidden="true" /> Leinfelden-Echterdingen
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <ul className="grid gap-3 lg:col-span-5">
          {reasons.map(({ icon: Icon, title }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <li className="group flex items-center gap-5 rounded-[24px] border border-text-dark/[0.07] bg-white p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgba(0,0,0,.4)]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-text-dark text-neon transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <span className="text-lg font-semibold tracking-tight text-text-dark">{title}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
