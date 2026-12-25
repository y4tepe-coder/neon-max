'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, BellRing, CalendarCheck, CalendarPlus, Inbox, MailCheck, PhoneCall, PhoneForwarded, Bot, MessageCircleQuestion, type LucideIcon } from 'lucide-react'
import { Eyebrow, Reveal, ease } from '@/components/premium/Reveal'
import { GridPattern } from '@/components/ui/grid-pattern'

type Node = { icon: LucideIcon; label: string }
const flows: { title: string; nodes: [Node, Node, Node] }[] = [
  { title: 'Anfragen', nodes: [{ icon: Inbox, label: 'Anfrage' }, { icon: MailCheck, label: 'Antwort' }, { icon: CalendarCheck, label: 'Termin' }] },
  { title: 'Termine', nodes: [{ icon: CalendarPlus, label: 'Buchung' }, { icon: BellRing, label: 'Erinnerung' }, { icon: CalendarCheck, label: 'Kalender' }] },
  { title: 'Anrufe', nodes: [{ icon: PhoneCall, label: 'Anruf' }, { icon: Bot, label: 'Assistenz' }, { icon: PhoneForwarded, label: 'Rückruf' }] },
]

function FlowCard({ title, nodes, offset }: { title: string; nodes: [Node, Node, Node]; offset: number }) {
  const card = useRef<HTMLDivElement>(null)
  const visible = useInView(card)
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (reduced || !visible) {
      setStep(reduced ? 4 : 0)
      return
    }
    // Start at the first node when the card appears, independent of page load time.
    let id: number
    const start = window.setTimeout(() => {
      setStep(1)
      id = window.setInterval(() => setStep((v) => (v >= 4 ? 0 : v + 1)), 1000)
    }, 180 + offset)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(id)
    }
  }, [reduced, visible, offset])

  return (
    <div ref={card} className="relative h-full overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#141414] p-6 text-off-white shadow-[0_40px_80px_-50px_rgba(0,0,0,.8)] md:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 90% 0%, rgba(74,122,16,.32), transparent 70%)' }} />
      <h3 className="relative text-2xl font-bold tracking-tight">{title}</h3>
      <div className="relative mt-10 flex items-start justify-between" role="img" aria-label={`${title}: ${nodes.map((n) => n.label).join(', ')}`}>
        <span aria-hidden="true" className="absolute left-8 right-8 top-7 h-px bg-white/10" />
        <motion.span
          aria-hidden="true"
          className="absolute left-8 right-8 top-7 h-px origin-left bg-neon"
          initial={false}
          animate={{ scaleX: Math.min(1, Math.max(0, (step - 1) / 2)) }}
          transition={{ duration: reduced ? 0 : 0.9, ease }}
        />
        {nodes.map(({ icon: Icon, label }, i) => {
          const on = step > i
          return (
            <div key={label} className="relative z-10 flex w-16 flex-col items-center gap-3">
              <motion.span
                initial={false}
                animate={{ scale: step === i + 1 ? 1.12 : 1 }}
                transition={{ duration: reduced ? 0 : 0.5, ease }}
                className={`grid h-14 w-14 place-items-center rounded-2xl border transition-colors duration-500 ${on ? 'border-neon bg-neon text-text-dark shadow-[0_0_34px_-6px_rgba(197,247,79,.7)]' : 'border-white/10 bg-[#1d1d1d] text-white/55'}`}
              >
                <Icon size={22} aria-hidden="true" />
              </motion.span>
              <span className={`text-xs font-semibold transition-colors duration-500 ${on ? 'text-off-white' : 'text-white/60'}`}>{label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function YourFlowCard() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-neon p-6 text-text-dark shadow-[0_40px_80px_-50px_rgba(197,247,79,.6)] md:p-7">
      <h3 className="text-2xl font-bold tracking-tight">Ihr Ablauf?</h3>
      <div className="my-6 flex items-center justify-center">
        <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-text-dark text-neon">
          <span className="neon-ping absolute inset-0 rounded-2xl bg-text-dark/30" aria-hidden="true" />
          <MessageCircleQuestion size={26} className="relative" aria-hidden="true" />
        </span>
      </div>
      <Link href="#kontakt" className="group inline-flex items-center gap-2 text-base font-bold">
        Gemeinsam klären
        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  )
}

const steps = ['Sie melden sich', 'Wir klären gemeinsam', 'Sie entscheiden']

export default function AutomationConcept() {
  return (
    <section id="beispiele" className="relative overflow-hidden bg-off-white py-24 md:py-32" aria-labelledby="beispiele-heading">
      <GridPattern width={56} height={56} className="fill-transparent stroke-text-dark/[0.05] [mask-image:radial-gradient(700px_circle_at_85%_10%,#000,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow>Beispiele</Eyebrow>
          <h2 id="beispiele-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl md:text-6xl">
            Was Ihnen <span className="rounded-lg bg-neon px-2 box-decoration-clone">Arbeit abnimmt.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-16 md:gap-5">
          {flows.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <FlowCard {...f} offset={i * 130} />
            </Reveal>
          ))}
          <Reveal delay={0.24}>
            <YourFlowCard />
          </Reveal>
        </div>

        <Reveal className="mt-16 md:mt-24">
          <ol className="grid gap-3 md:grid-cols-3 md:gap-5" aria-label="So läuft es ab">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-full border border-text-dark/[0.08] bg-white py-3 pl-3 pr-6 shadow-[0_20px_40px_-30px_rgba(0,0,0,.3)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-text-dark text-base font-bold text-neon">{i + 1}</span>
                <span className="text-lg font-semibold tracking-tight text-text-dark">{s}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
