'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { Check, CalendarCheck, Inbox, MailCheck, ListChecks } from 'lucide-react'
import { GradientWave } from '@/components/ui/gradient-wave'
import { GridPattern } from '@/components/ui/grid-pattern'
import { BorderBeam } from '@/components/ui/border-beam'
import { OrbitCTA } from '@/components/ui/orbit-cta'

const ease = [0.16, 1, 0.3, 1] as const
const audiences = ['Gründer.', 'Freelancer.', 'Selbstständige.']

function useFade() {
  const reduced = useReducedMotion()
  return (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 22, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: reduced ? 0 : 0.9, delay: reduced ? 0 : delay, ease },
  } as const)
}

function RotatingAudience() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setI((v) => (v + 1) % audiences.length), 2600)
    return () => window.clearInterval(id)
  }, [reduced])
  return (
    <span className="relative inline-grid align-bottom" aria-hidden="true">
      {/* reserve the widest word so nothing jumps */}
      {audiences.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1">{w}</span>
      ))}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={audiences[i]}
          initial={{ y: '0.6em', opacity: 0, filter: 'blur(10px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-0.6em', opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.7, ease }}
          className="col-start-1 row-start-1 text-neon"
        >
          {audiences[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function HeroBackground() {
  return (
    <>
      <GradientWave
        colors={['#0a0a0a', '#0e1502', '#1a2e04', '#4a7a10', '#0a0a0a']}
        shadowPower={7}
        darkenTop={false}
        noiseFrequency={[0.00012, 0.00025]}
        deform={{ incline: 0.25, noiseAmp: 90, noiseFlow: 1.0, noiseSeed: 8 }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(100deg, rgba(10,10,10,.92) 0%, rgba(10,10,10,.7) 38%, rgba(10,10,10,.25) 72%, rgba(10,10,10,.1) 100%)' }}
        aria-hidden="true"
      />
      <GridPattern
        width={64}
        height={64}
        x={-1}
        y={-1}
        squares={[[14, 2], [17, 4], [19, 1], [15, 6], [21, 5], [12, 8]]}
        className="fill-neon/[0.035] stroke-white/[0.045] [mask-image:radial-gradient(900px_circle_at_80%_20%,#000,transparent_75%)]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0A0A0A]" aria-hidden="true" />
      <div className="neon-noise pointer-events-none absolute inset-0" aria-hidden="true" />
    </>
  )
}

function WebsiteShowcase() {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 40, rotateX: 18, rotateY: -14 }}
      animate={{ opacity: 1, y: 0, rotateX: 6, rotateY: -10 }}
      transition={{ duration: reduced ? 0 : 1.3, delay: reduced ? 0 : 0.35, ease }}
      className="relative mx-auto w-full max-w-[640px] [transform-style:preserve-3d]"
      style={{ transformPerspective: 1600 }}
    >
      <div className="relative rounded-[22px] border border-white/10 bg-[#101010]/90 p-1.5 shadow-[0_60px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(197,247,79,.06)] backdrop-blur">
        <BorderBeam size={220} duration={10} />
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 flex h-6 flex-1 items-center rounded-full bg-white/[0.06] px-3 text-[11px] font-medium text-white/55">
            EnVT Energieberatung · Live-Projekt
          </span>
        </div>
        <div className="overflow-hidden rounded-[16px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projekte/envt-desktop.jpg"
            alt="Startseite der Website EnVT Energieberatung, gestaltet von NEON BW"
            width={1440}
            height={810}
            className="block aspect-[16/9] w-full object-cover object-top"
          />
        </div>
      </div>

      {/* phone */}
      <div className="neon-float-delayed absolute -bottom-10 -left-6 w-[30%] min-w-[130px] [transform:translateZ(60px)] xl:-left-12">
        <div className="rounded-[26px] border border-white/15 bg-[#0b0b0b] p-1.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,.95)]">
          <div className="overflow-hidden rounded-[20px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projekte/envt-mobile.jpg" alt="" width={780} height={975} className="block aspect-[4/5] w-full object-cover object-top" />
          </div>
        </div>
      </div>

      {/* chip */}
      <div className="neon-float absolute -right-3 -top-5 [transform:translateZ(80px)] xl:-right-8">
        <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#141414]/90 py-2 pl-3 pr-4 text-[13px] font-medium text-off-white shadow-[0_20px_40px_-20px_rgba(0,0,0,.9)] backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="neon-ping absolute inset-0 rounded-full bg-neon" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-neon" />
          </span>
          Online nach Ihrer Freigabe
        </div>
      </div>
    </motion.div>
  )
}

const flowSteps = [
  { icon: Inbox, title: 'Neue Anfrage über die Website', meta: 'Formular' },
  { icon: MailCheck, title: 'Eingangsbestätigung verschickt', meta: 'E-Mail' },
  { icon: CalendarCheck, title: 'Terminvorschlag im Kalender', meta: 'Kalender' },
  { icon: ListChecks, title: 'Eintrag in Ihrer Kundenliste', meta: 'Liste' },
]

function AutomationShowcase() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  useEffect(() => {
    if (reduced) {
      setActive(flowSteps.length)
      return
    }
    const id = window.setInterval(() => setActive((v) => (v >= flowSteps.length + 1 ? 0 : v + 1)), 1300)
    return () => window.clearInterval(id)
  }, [reduced])
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 1, delay: reduced ? 0 : 0.35, ease }}
      className="relative mx-auto w-full max-w-[460px]"
    >
      <div className="relative rounded-[26px] border border-white/10 bg-[#0f0f0f]/85 p-5 shadow-[0_60px_120px_-40px_rgba(0,0,0,.9)] backdrop-blur-xl sm:p-6">
        <BorderBeam size={180} duration={9} />
        <div className="mb-5 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Beispielablauf</span>
          <span className="rounded-full bg-neon/10 px-2.5 py-1 text-[11px] font-semibold text-neon">läuft automatisch</span>
        </div>
        <ol className="relative flex flex-col gap-3">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-white/10" />
          {flowSteps.map(({ icon: Icon, title, meta }, i) => {
            const done = i < active
            return (
              <li key={title} className="relative flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3 transition-colors duration-500" style={done ? { borderColor: 'rgba(197,247,79,.25)', background: 'rgba(197,247,79,.05)' } : undefined}>
                <span className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${done ? 'bg-neon text-text-dark' : 'bg-white/[0.06] text-white/50'}`}>
                  {done ? <Check size={19} strokeWidth={2.6} /> : <Icon size={19} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-sm font-semibold transition-colors duration-500 ${done ? 'text-off-white' : 'text-white/55'}`}>{title}</span>
                  <span className="block text-xs text-white/40">{meta}</span>
                </span>
              </li>
            )
          })}
        </ol>
        <p className="mt-5 text-xs leading-relaxed text-white/40">Illustration. Welche Schritte bei Ihnen sinnvoll sind, klären wir im Analyse-Talk.</p>
      </div>
    </motion.div>
  )
}

export default function Hero({ automation = false }: { automation?: boolean }) {
  const fade = useFade()
  const trust = automation
    ? ['Sie sehen alles vor dem Start', 'Sie entscheiden, was automatisch läuft', 'Persönlich aus Leinfelden-Echterdingen']
    : ['Vorschau, bevor etwas online geht', 'Ein fester Ansprechpartner', 'Für Handy und Computer']

  return (
    <section id="start" data-nav-theme="dark" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0A0A0A] text-off-white" aria-label="Einstieg">
      <HeroBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 md:pt-36 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-40">
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div {...fade(0)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-[13px] font-medium text-white/80 backdrop-blur-md">
              <span className="rounded-full bg-neon px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-text-dark">
                {automation ? 'Neu' : 'BW'}
              </span>
              {automation ? 'Automationen für kleine Betriebe' : 'Webdesign aus Leinfelden-Echterdingen'}
            </span>
          </motion.div>

          {automation ? (
            <motion.h1 {...fade(0.08)} className="mt-7 text-[clamp(2.6rem,9vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              Abläufe
              <br />
              <span className="text-neon">automatisieren.</span>
            </motion.h1>
          ) : (
            <motion.h1
              {...fade(0.08)}
              aria-label="Websites für Gründer, Freelancer und Selbstständige"
              className="mt-7 text-[clamp(2.6rem,9.4vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.04em]"
            >
              <span aria-hidden="true">Websites für</span>
              <br />
              <RotatingAudience />
            </motion.h1>
          )}

          <motion.p {...fade(0.18)} className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-white/70 md:mt-7 md:text-xl">
            {automation
              ? 'Weniger Routine bei Anfragen, Terminen und Nachfassen. Eingerichtet für Selbstständige und kleine Betriebe – Sie entscheiden, wann Sie selbst übernehmen.'
              : 'Moderne Websites, die Ihr Angebot auf den Punkt bringen. Persönlich gestaltet in der Region Stuttgart – und Sie sehen alles, bevor es online geht.'}
          </motion.p>

          <motion.div {...fade(0.28)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <OrbitCTA href="#kontakt">{automation ? 'Analyse-Talk anfragen' : 'Gespräch anfragen'}</OrbitCTA>
            <Link
              href={automation ? '#telefonbeispiel' : '#projekte'}
              className="inline-flex h-14 items-center justify-center rounded-full px-6 text-base font-semibold text-white/80 underline-offset-[6px] transition-colors hover:text-white hover:underline sm:px-2"
            >
              {automation ? 'Telefonbeispiel ansehen' : 'Projekt ansehen'}
            </Link>
          </motion.div>

          <motion.ul {...fade(0.38)} className="mt-9 flex flex-col gap-2.5 text-sm text-white/65 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-neon/15 text-neon">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="lg:col-span-6 lg:pl-6 xl:pl-10">
          {automation ? <AutomationShowcase /> : <WebsiteShowcase />}
        </div>
      </div>
    </section>
  )
}
