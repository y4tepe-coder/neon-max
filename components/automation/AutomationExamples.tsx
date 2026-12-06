'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, BookOpen, CalendarCheck, Inbox, PhoneIncoming, PhoneForwarded } from 'lucide-react'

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

const examples = [
  {
    icon: Inbox,
    title: 'Anfragen aufnehmen',
    body: 'Anfragen sammeln und an die richtige Person weiterleiten.',
  },
  {
    icon: CalendarCheck,
    title: 'Termine organisieren',
    body: 'Buchungen in den Kalender übernehmen und Erinnerungen verschicken.',
  },
  {
    icon: PhoneForwarded,
    title: 'Anrufe auffangen',
    body: 'Häufige Fragen beantworten und Rückrufe an Ihr Team geben.',
  },
] as const

const easeOut = [0.16, 1, 0.3, 1] as const

export default function AutomationExamples() {
  const [step, setStep] = useState(0)
  const reduced = useReducedMotion()
  const current = steps[step]
  const Icon = current.icon

  return (
    <>
      <section id="telefonbeispiel" className="neon-automation-demo section-pad bg-off-white" aria-labelledby="telefon-heading">
        <div className="container-xl">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: reduced ? 0 : 0.6, ease: easeOut }}
            className="max-w-3xl mb-9 md:mb-14"
          >
            <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-4">Telefonbeispiel</p>
            <h2 id="telefon-heading" className="heading-section text-text-dark mb-5 text-balance">
              So funktioniert die Telefonassistenz
            </h2>
            <p className="text-body">
              Spielen Sie einen Anruf durch. Es wird niemand angerufen.
            </p>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: reduced ? 0 : 0.65, ease: easeOut }}
            className="relative overflow-hidden rounded-2xl bg-[#0A1400] p-4 sm:p-8 lg:p-10 text-off-white"
          >
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
              style={{ background: 'radial-gradient(ellipse at 75% 30%, rgba(197,247,79,0.12), transparent 68%)' }}
            />
            <div className="relative grid gap-5 lg:grid-cols-[1fr_1.7fr]">
              <ol className="grid items-start gap-2 sm:grid-cols-3 lg:grid-cols-1" aria-label="Schritte des Beispielanrufs">
                {steps.map(({ label, icon: StepIcon }, index) => (
                  <li key={label}>
                    <button
                      type="button"
                      aria-pressed={step === index}
                      aria-controls="telefon-beispiel-schritt"
                      onClick={() => setStep(index)}
                      className={`w-full min-h-[48px] rounded-xl px-3 py-3 flex items-center gap-3 text-left text-sm font-semibold transition-colors border ${
                        step === index
                          ? 'border-neon/60 bg-neon/10 text-neon'
                          : 'border-white/15 text-white/85 hover:border-neon/50'
                      }`}
                    >
                      <StepIcon size={18} aria-hidden="true" className="shrink-0" />
                      <span>{index + 1}. {label}</span>
                    </button>
                  </li>
                ))}
              </ol>

              <div id="telefon-beispiel-schritt" aria-live="polite" className="relative rounded-2xl border border-neon/30 bg-[#141e00] p-5 sm:p-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
                    className="min-h-[11rem]"
                  >
                    <div className="inline-flex items-center gap-2 text-sm text-neon/90 font-semibold mb-3">
                      <Icon size={17} aria-hidden="true" />
                      {current.speaker}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight mb-3">
                      {current.title}
                    </h3>
                    <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-xl">
                      {current.text}
                    </p>
                  </motion.div>
                </AnimatePresence>
                {step < steps.length - 1 ? (
                  <button type="button" onClick={() => setStep(step + 1)}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-neon hover:text-off-white transition-colors"
                  >
                    Nächster Schritt
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <a href="#einsatzbereiche"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-neon hover:text-off-white transition-colors"
                  >
                    Einsatzbereiche ansehen
                    <ArrowDown size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="einsatzbereiche" className="section-pad bg-warm-gray" aria-labelledby="automation-examples-heading">
        <div className="container-xl">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: reduced ? 0 : 0.6, ease: easeOut }}
            className="max-w-3xl mb-9 md:mb-14"
          >
            <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-4">Einsatzbereiche</p>
            <h2 id="automation-examples-heading" className="heading-section text-text-dark mb-5 text-balance">
              Was Sie automatisieren können
            </h2>
            <p className="text-body">
              Sie bestimmen, wann Ihr Team übernimmt.
            </p>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {examples.map(({ icon: ExampleIcon, title, body }, i) => (
              <motion.article
                key={title}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : i * 0.08, ease: easeOut }}
                className="rounded-2xl border border-border-light bg-white p-6 card-hover"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-neon/15 text-neon-dim">
                  <ExampleIcon size={19} aria-hidden="true" />
                </div>
                <h3 className="heading-card text-text-dark mb-2">{title}</h3>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed">{body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
