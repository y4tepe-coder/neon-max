'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, BookOpen, PhoneIncoming, PhoneForwarded, RotateCcw } from 'lucide-react'
import { Eyebrow, Reveal, ease } from '@/components/premium/Reveal'
import { GridPattern } from '@/components/ui/grid-pattern'

const steps = [
  {
    label: 'Anruf annehmen',
    icon: PhoneIncoming,
    title: 'Hallo, haben Sie morgen geöffnet?',
    speaker: 'Kunde',
    text: 'Die Assistenz nimmt ab, wenn Ihr Team gerade beschäftigt ist.',
  },
  {
    label: 'Frage beantworten',
    icon: BookOpen,
    title: 'Morgen sind wir von 9 bis 17 Uhr für Sie da.',
    speaker: 'Telefonassistenz',
    text: 'Die KI antwortet mit den Angaben, die Sie hinterlegen. Preise oder Zusagen klärt Ihr Team.',
  },
  {
    label: 'Rückruf melden',
    icon: PhoneForwarded,
    title: 'Das klärt unser Team gern mit Ihnen.',
    speaker: 'Übergabe an das Team',
    text: 'Auf Wunsch leitet die Assistenz das Anliegen und die Rückrufnummer an Ihr Team weiter.',
  },
] as const

export default function AutomationExamples() {
  const [step, setStep] = useState(0)
  const reduced = useReducedMotion()
  const current = steps[step]

  return (
    <section id="telefonbeispiel" data-nav-theme="dark" className="neon-automation-demo relative overflow-hidden bg-dark-bg py-24 text-off-white md:py-32" aria-labelledby="telefon-heading">
      <GridPattern width={56} height={56} className="fill-transparent stroke-white/[0.05] [mask-image:radial-gradient(700px_circle_at_80%_30%,#000,transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(197,247,79,.16),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow dark>Telefonbeispiel</Eyebrow>
            <h2 id="telefon-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl md:text-6xl">
              Ein Anruf, <span className="text-neon">durchgespielt.</span>
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-white/65">
              So kann eine Telefonassistenz arbeiten, wenn Sie gerade nicht rangehen. Klicken Sie sich durch – es wird niemand angerufen.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="mt-10 flex flex-col gap-2" aria-label="Schritte des Beispielanrufs">
              {steps.map(({ label, icon: StepIcon, text }, index) => {
                const on = step === index
                return (
                  <li key={label}>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="telefon-beispiel-schritt"
                      onClick={() => setStep(index)}
                      className={`group relative w-full overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors duration-300 ${
                        on ? 'border-neon/40 bg-white/[0.06]' : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${on ? 'bg-neon text-text-dark' : 'bg-white/[0.06] text-white/70'}`}>
                          <StepIcon size={18} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className={`block text-[15px] font-semibold ${on ? 'text-off-white' : 'text-white/75'}`}>
                            {index + 1}. {label}
                          </span>
                          <AnimatePresence initial={false}>
                            {on && (
                              <motion.span
                                initial={reduced ? false : { height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={reduced ? undefined : { height: 0, opacity: 0 }}
                                transition={{ duration: reduced ? 0 : 0.35, ease }}
                                className="block overflow-hidden text-sm leading-relaxed text-white/60"
                              >
                                <span className="block pt-1">{text}</span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[380px]">
            <div aria-hidden="true" className="neon-float absolute -left-6 top-16 hidden rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-xs text-white/70 backdrop-blur sm:block">
              Illustration · Beispielablauf
            </div>
            <div className="rounded-[44px] border border-white/10 bg-gradient-to-b from-[#1d1d1d] to-[#0d0d0d] p-3 shadow-[0_60px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(255,255,255,.03)_inset]">
              <div className="relative overflow-hidden rounded-[34px] bg-[#0B0F05]">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_50%_0%,rgba(197,247,79,.22),transparent_70%)]" />
                <div className="relative flex flex-col items-center px-6 pb-6 pt-8">
                  <div aria-hidden="true" className="mb-6 h-6 w-24 rounded-full bg-black" />
                  <span className="relative grid h-16 w-16 place-items-center rounded-full bg-neon text-text-dark">
                    <span className="neon-ping absolute inset-0 rounded-full bg-neon/40" aria-hidden="true" />
                    <PhoneIncoming size={24} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-sm font-semibold">Telefonassistenz</p>
                  <p className="text-xs text-white/50">Beispielanruf · niemand wird angerufen</p>

                  <div id="telefon-beispiel-schritt" aria-live="polite" className="mt-7 flex min-h-[15.5rem] w-full flex-col gap-3">
                    <AnimatePresence initial={false}>
                      {steps.slice(0, step + 1).map((s, i) => {
                        const caller = s.speaker === 'Kunde'
                        return (
                          <motion.div
                            key={s.label}
                            initial={reduced ? false : { opacity: 0, y: 14, scale: 0.97 }}
                            animate={{ opacity: i === step ? 1 : 0.55, y: 0, scale: 1 }}
                            exit={reduced ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: reduced ? 0 : 0.45, ease }}
                            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-snug ${
                              caller ? 'self-start rounded-bl-md bg-white/[0.08] text-off-white' : 'self-end rounded-br-md bg-neon text-text-dark'
                            }`}
                          >
                            <span className={`mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] ${caller ? 'text-white/50' : 'text-text-dark/60'}`}>{s.speaker}</span>
                            {s.title}
                          </motion.div>
                        )
                      })}
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 flex w-full items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-white/45">Schritt {step + 1} / {steps.length}</span>
                    {step < steps.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/[0.08] px-4 text-sm font-semibold text-off-white transition-colors hover:bg-white/[0.14]"
                      >
                        Nächster Schritt <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    ) : (
                      <span className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setStep(0)}
                          aria-label="Beispiel neu starten"
                          className="grid h-11 w-11 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/[0.08] hover:text-off-white"
                        >
                          <RotateCcw size={15} aria-hidden="true" />
                        </button>
                        <a
                          href="#einsatzbereiche"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-neon px-4 text-sm font-semibold text-text-dark transition-colors hover:bg-neon-dim"
                        >
                          Einsatzbereiche <ArrowDown size={15} aria-hidden="true" />
                        </a>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <p className="sr-only">{current.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
