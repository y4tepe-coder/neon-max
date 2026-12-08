'use client'

import { useRef, type MouseEvent } from 'react'
import { BriefcaseBusiness, Rocket, Store } from 'lucide-react'
import { Reveal } from '@/components/premium/Reveal'
import { GridPattern } from '@/components/ui/grid-pattern'

const groups = [
  { icon: Rocket, title: 'Gründer', text: 'Ihre erste Website zeigt, was Sie anbieten und wie man Sie erreicht.' },
  { icon: BriefcaseBusiness, title: 'Freelancer', text: 'Ein Portfolio, in dem neue Auftraggeber Ihre Projekte kennenlernen.' },
  { icon: Store, title: 'Betriebe', text: 'Leistungen, Öffnungszeiten und Anfahrt für Kunden aus der Region.' },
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
        <Reveal className="max-w-3xl">
          <h2 id="fuer-wen-heading" className="text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl md:text-6xl">
            Für alle, die gerade <span className="underline decoration-neon decoration-[0.12em] underline-offset-[0.09em] [text-decoration-skip-ink:none]">durchstarten</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {groups.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <SpotlightCard>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-text-dark text-neon shadow-[0_12px_24px_-12px_rgba(0,0,0,.6)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-8 text-2xl font-bold tracking-tight text-text-dark md:text-[1.7rem] md:leading-tight">{title}</h3>
                <p className="mt-2 text-base text-text-muted">{text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
