'use client'

import { useRef, type MouseEvent } from 'react'
import { BriefcaseBusiness, Check, Hammer, Rocket, Store, UserRound } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/premium/Reveal'
import { GridPattern } from '@/components/ui/grid-pattern'

const primary = [
  {
    icon: Rocket,
    title: 'Gründer',
    lead: 'Sie starten gerade in die Selbstständigkeit?',
    text: 'Eine klare Website zeigt vom ersten Tag an, was Sie anbieten – und wie man Sie erreicht.',
    points: ['Ihr Angebot verständlich erklärt', 'Kontakt mit einem Klick', 'Texte müssen noch nicht fertig sein'],
  },
  {
    icon: BriefcaseBusiness,
    title: 'Freelancer',
    lead: 'Ihre Arbeit soll für sich sprechen?',
    text: 'Zeigen Sie, was Sie können und wie Sie arbeiten – und machen Sie es Interessenten leicht, Sie anzufragen.',
    points: ['Leistungen und Arbeitsweise auf einen Blick', 'Für Handy und Computer', 'Später selbst änderbar, wenn gewünscht'],
  },
]

const others = [
  { icon: UserRound, label: 'Selbstständige' },
  { icon: Hammer, label: 'Handwerk' },
  { icon: Store, label: 'Kleine Betriebe' },
]

function SpotlightCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      ref={ref}
      onMouseMove={move}
      className="group relative h-full overflow-hidden rounded-[28px] border border-text-dark/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,.04),0_30px_60px_-40px_rgba(0,0,0,.35)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(0,0,0,.04),0_40px_80px_-40px_rgba(0,0,0,.45)] sm:p-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x,50%) var(--y,0%), rgba(197,247,79,.22), transparent 60%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

export default function ZeitSparen() {
  return (
    <section id="fuer-wen" className="relative overflow-hidden bg-off-white py-24 md:py-32" aria-labelledby="fuer-wen-heading">
      <GridPattern width={56} height={56} className="fill-transparent stroke-text-dark/[0.05] [mask-image:radial-gradient(700px_circle_at_15%_10%,#000,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Für wen</Eyebrow>
            <h2 id="fuer-wen-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl md:text-6xl">
              Für alle, die gerade durchstarten.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-text-muted">
              Besonders gern arbeite ich mit Gründern und Freelancern. Eine gute Website ist aber für jeden da – egal, wie groß Ihr Betrieb ist.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
          {primary.map(({ icon: Icon, title, lead, text, points }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <SpotlightCard>
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-text-dark text-neon shadow-[0_12px_24px_-12px_rgba(0,0,0,.6)]">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-text-dark/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Schwerpunkt
                  </span>
                </div>
                <h3 className="mt-8 text-3xl font-bold tracking-tight text-text-dark md:text-4xl">{title}</h3>
                <p className="mt-3 text-lg font-medium text-text-dark">{lead}</p>
                <p className="mt-2 text-base leading-relaxed text-text-muted">{text}</p>
                <ul className="mt-7 grid gap-2.5 border-t border-text-dark/[0.07] pt-6">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[15px] text-text-dark">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-neon text-text-dark">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-5 flex flex-col gap-4 rounded-[28px] border border-text-dark/[0.08] bg-warm-gray/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="text-base font-medium text-text-dark">Und natürlich auch für:</p>
          <ul className="flex flex-wrap gap-2">
            {others.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-text-dark/10 bg-white px-4 py-2 text-sm font-medium text-text-dark">
                <Icon size={15} className="text-text-muted" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
