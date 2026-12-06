'use client'

import { ArrowUpRight, Calculator, CalendarCheck, Globe2 } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { BorderBeam } from '@/components/ui/border-beam'
import { Eyebrow, Reveal } from '@/components/premium/Reveal'
import { OrbitCTA } from '@/components/ui/orbit-cta'

const project = {
  name: 'EnVT Energieberatung',
  category: 'Energieberatung · Region Stuttgart',
  description: 'Website für eine Energieberatung: Besucher können ihren Energiebedarf berechnen und direkt einen Termin buchen.',
  features: [
    { icon: Globe2, label: 'Website' },
    { icon: CalendarCheck, label: 'Terminbuchung' },
    { icon: Calculator, label: 'Energierechner' },
  ],
  href: 'https://lavender-oryx-218223.hostingersite.com',
}

export default function PortfolioSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateX = useTransform(scrollYProgress, [0, 0.45], reduced ? [0, 0] : [18, 0])
  const scale = useTransform(scrollYProgress, [0, 0.45], reduced ? [1, 1] : [0.92, 1])
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [40, -40])

  return (
    <section id="projekte" data-nav-theme="dark" className="relative overflow-hidden bg-[#0A0A0A] py-24 text-off-white md:py-32" aria-labelledby="portfolio-heading">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(74,122,16,.35), transparent 70%)' }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow dark>Referenz</Eyebrow>
            <h2 id="portfolio-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl md:text-6xl">
              Live-Projekt: <span className="text-neon">EnVT Energieberatung.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-white/65">{project.description}</p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-12 [perspective:1600px] md:mt-16">
          <motion.div style={{ rotateX, scale, y }} className="relative mx-auto max-w-6xl origin-bottom">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live ansehen (öffnet in neuem Tab)`}
              className="group relative block rounded-[28px] border border-white/10 bg-[#121212] p-2 shadow-[0_80px_140px_-60px_rgba(0,0,0,1)] md:p-3"
            >
              <BorderBeam size={260} duration={12} />
              <div className="flex items-center gap-2 px-3 pb-3 pt-1.5 md:px-4">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-3 hidden h-7 flex-1 items-center rounded-full bg-white/[0.05] px-4 text-xs text-white/50 sm:flex">{project.name} · Live-Projekt</span>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-neon px-3 py-1 text-xs font-bold text-text-dark sm:ml-3">
                  Live ansehen <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                </span>
              </div>
              <div className="relative overflow-hidden rounded-[20px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projekte/envt-desktop.jpg" alt={`Startseite ${project.name}`} width={1440} height={810} loading="lazy" className="hidden aspect-[16/9] w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.02] sm:block" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projekte/envt-mobile.jpg" alt={`Startseite ${project.name} auf dem Handy`} width={780} height={975} loading="lazy" className="block aspect-[4/5] w-full object-cover object-top sm:hidden" />
              </div>
            </a>
          </motion.div>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:mt-14 md:grid-cols-3">
          <Reveal className="rounded-[24px] border border-white/[0.08] bg-white/[0.03] p-6 md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{project.category}</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {project.features.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-off-white">
                  <Icon size={15} className="text-neon" aria-hidden="true" /> {label}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-between gap-5 rounded-[24px] bg-neon p-6 text-text-dark">
            <p className="text-xl font-bold leading-snug tracking-tight">Ihr Projekt könnte das nächste sein.</p>
            <OrbitCTA href="#kontakt" variant="dark" size="md" className="self-start">Gespräch anfragen</OrbitCTA>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
