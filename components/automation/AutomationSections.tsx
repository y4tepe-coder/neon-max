'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import {
  BellRing, Bot, CalendarCheck, Check, ClipboardList, FileText, FlaskConical,
  FolderOpen, Handshake, Inbox, Lightbulb, ListChecks, MailCheck, Mails,
  MonitorCheck, Newspaper, Phone, PhoneForwarded, Share2, Sparkles, Star, UserPlus, Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/premium/Reveal'
import { GridPattern } from '@/components/ui/grid-pattern'
import { OrbitCTA } from '@/components/ui/orbit-cta'

/* ── Ablauf ─────────────────────────────────────────────── */

const processSteps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Lightbulb,
    title: 'Analyse-Talk',
    body: 'Wir schauen uns an, welche Abläufe bei Ihnen Zeit kosten und was sich sinnvoll automatisieren lässt. Sie müssen nichts vorbereiten, außer kurz zu schildern, wie Anfragen, Termine oder Wiederholungen heute laufen.',
  },
  {
    icon: ClipboardList,
    title: 'Konzept',
    body: 'Sie erhalten einen klaren Vorschlag: welche Schritte automatisch laufen, welche bei Ihnen bleiben und womit wir arbeiten. Nichts wird eingerichtet, bevor Sie dem Konzept zugestimmt haben.',
  },
  {
    icon: Wrench,
    title: 'Umsetzung',
    body: 'Die vereinbarten Abläufe werden eingerichtet und miteinander verbunden – zum Beispiel Formular, E-Mail, Kalender oder Liste.',
  },
  {
    icon: FlaskConical,
    title: 'Test',
    body: 'Wir prüfen den Ablauf mit konkreten Beispielen. Sie sehen, was passiert, und können Anpassungen nennen, bevor er live geht.',
  },
  {
    icon: Handshake,
    title: 'Übergabe und Betreuung',
    body: 'Sie wissen, wie der Ablauf funktioniert und wen Sie ansprechen. Anpassungen nach der Übergabe klären wir im Anschluss.',
  },
]

export function AutomationProcess() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  return (
    <section id="ablauf" className="relative bg-off-white py-24 md:py-32" aria-labelledby="ablauf-heading">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <GridPattern width={56} height={56} className="fill-transparent stroke-text-dark/[0.05] [mask-image:radial-gradient(700px_circle_at_10%_0%,#000,transparent_70%)]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow>Ablauf</Eyebrow>
            <h2 id="ablauf-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl md:text-6xl">
              In fünf Schritten zum laufenden Ablauf.
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-text-muted">
              Anfragen, Termine und Erinnerungen laufen oft immer gleich ab. Diese Schritte lassen sich so einrichten, dass sie im Hintergrund laufen – und Sie geben alles frei, bevor es startet.
            </p>
          </Reveal>
        </div>

        <div ref={ref} role="list" aria-label="Ablauf in fünf Schritten" className="relative flex flex-col gap-4 lg:col-span-7">
          <div aria-hidden="true" className="pointer-events-none absolute bottom-10 left-[2.6rem] top-10 w-px bg-text-dark/10 sm:left-[2.85rem]" />
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleY: line }}
            className="pointer-events-none absolute bottom-10 left-[2.6rem] top-10 w-px origin-top bg-text-dark sm:left-[2.85rem]"
          />
          {processSteps.map(({ icon: StepIcon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div role="listitem" className="group relative flex gap-5 rounded-[24px] border border-text-dark/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.04),0_24px_48px_-36px_rgba(0,0,0,.35)] transition-transform duration-500 hover:-translate-x-1 sm:gap-6 sm:p-6">
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-text-dark text-neon shadow-[0_10px_20px_-10px_rgba(0,0,0,.6)] transition-transform duration-500 group-hover:-rotate-6">
                  <StepIcon size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Schritt {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-xl font-semibold leading-snug tracking-[-0.015em] text-text-dark">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-text-muted sm:text-base">{body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Beispiele ──────────────────────────────────────────── */

type Example = { icon: LucideIcon; title: string; body: string; before?: string; after?: string }

const groups: { title: string; examples: Example[] }[] = [
  {
    title: 'Anfragen und erster Kontakt',
    examples: [
      {
        icon: Inbox,
        title: 'Kontaktformular mit Antwort und Liste',
        body: 'Eine Anfrage kommt über die Website. Der Absender erhält eine Eingangsbestätigung, der Eintrag landet in Ihrer Liste oder in Ihrem CRM.',
        before: 'Die Nachricht liegt im Postfach, die Angaben stehen nirgendwo zentral.',
        after: 'Jede Anfrage wird bestätigt, erfasst und ist sofort auffindbar.',
      },
      {
        icon: MailCheck,
        title: 'Automatische Antwort per E-Mail oder WhatsApp',
        body: 'Geht eine Anfrage ein, erhält die Person sofort eine kurze Bestätigung und weiß, wann Sie sich melden – auch außerhalb Ihrer Arbeitszeit.',
      },
      {
        icon: Bot,
        title: 'FAQ-Chatbot auf der Website',
        body: 'Häufige Fragen zu Angebot, Ablauf oder Erreichbarkeit werden auf der Website beantwortet. Bei Ihnen kommen vor allem die Anfragen an, die eine persönliche Antwort brauchen.',
      },
      {
        icon: Mails,
        title: 'E-Mails vorsortieren',
        body: 'Eingehende Nachrichten werden nach festgelegten Regeln sortiert, gekennzeichnet oder weitergeleitet.',
        before: 'Wichtige und unwichtige Mails liegen durcheinander.',
        after: 'Sie sehen zuerst, was eine Antwort braucht.',
      },
      {
        icon: Sparkles,
        title: 'Antworten und Texte mit KI-Unterstützung',
        body: 'Aus Ihren Vorlagen und Angaben entstehen Entwürfe für Antworten oder wiederkehrende Dokumente. Sie prüfen den Text, bevor etwas rausgeht.',
        before: 'Standardantworten entstehen jedes Mal neu.',
        after: 'Sie starten mit einem passenden Entwurf und geben nur noch frei.',
      },
      {
        icon: PhoneForwarded,
        title: 'Optional: Anrufe auffangen',
        body: 'Häufige Fragen können beantwortet und Rückrufe an Sie übergeben werden, wenn Sie gerade nicht erreichbar sind. Ein Beispiel sehen Sie oben im Telefonbeispiel.',
        before: 'Anrufe gehen verloren oder müssen später mühsam geklärt werden.',
        after: 'Das Anliegen ist aufgenommen, Sie rufen gezielt zurück.',
      },
    ],
  },
  {
    title: 'Termine und Zusammenarbeit',
    examples: [
      {
        icon: CalendarCheck,
        title: 'Terminbuchung mit Erinnerungen',
        body: 'Buchungen werden in den Kalender übernommen. Bestätigung und Erinnerung gehen automatisch raus. Eine kurze Rückbestätigung verringert, dass Termine einfach ausfallen.',
        before: 'Termine werden hin- und hergeschrieben, Erinnerungen fehlen.',
        after: 'Der Kalender ist aktuell, Kundinnen und Kunden werden rechtzeitig erinnert.',
      },
      {
        icon: UserPlus,
        title: 'Onboarding neuer Kunden',
        body: 'Nach der Auftragserteilung geht eine klare Liste raus, welche Unterlagen, Texte, Bilder oder Zugänge noch fehlen – mit einer Erinnerung, wenn etwas offen bleibt.',
      },
    ],
  },
  {
    title: 'Angebot, Zahlung und danach',
    examples: [
      {
        icon: FileText,
        title: 'Angebote und Rechnungen erstellen',
        body: 'Aus Ihren Vorlagen und den vereinbarten Angaben entsteht ein Entwurf für Angebot oder Rechnung. Sie prüfen und versenden, ohne dieselben Daten abzutippen.',
      },
      {
        icon: BellRing,
        title: 'Nachfassen bei Angeboten und Rechnungen',
        body: 'Nach festgelegten Fristen geht eine höfliche Erinnerung raus. Sie sehen, was noch offen ist.',
        before: 'Offene Angebote und Rechnungen bleiben liegen, bis Sie selbst nachhaken.',
        after: 'Das Nachfassen läuft zuverlässig, ohne dass Sie jede Frist im Kopf behalten.',
      },
      {
        icon: FolderOpen,
        title: 'Belege für den Steuerberater',
        body: 'Rechnungen, Belege und typische Unterlagen landen in einem festgelegten Ordner. Zum Monatsende müssen Sie nicht erst alles zusammensuchen.',
      },
      {
        icon: Star,
        title: 'Google-Bewertung nach dem Auftrag',
        body: 'Nach einem abgeschlossenen Auftrag geht eine höfliche Bitte um eine Bewertung raus. Die Anfrage wird nicht vergessen, sobald der nächste Auftrag beginnt.',
      },
    ],
  },
  {
    title: 'Sichtbarkeit',
    examples: [
      {
        icon: Share2,
        title: 'Beiträge für soziale Netzwerke planen',
        body: 'Sie planen Inhalte vor und geben sie frei. Die Veröffentlichung erfolgt zum gesetzten Termin.',
        before: 'Beiträge entstehen unter Zeitdruck oder bleiben liegen.',
        after: 'Sie entscheiden Inhalt und Zeitpunkt, der Rest läuft zum geplanten Termin.',
      },
      {
        icon: Newspaper,
        title: 'Newsletter',
        body: 'Freigegebene Inhalte gehen zum geplanten Zeitpunkt an Ihre Liste – ohne den Versand jedes Mal von Hand anzustoßen.',
      },
    ],
  },
  {
    title: 'Website und interne Abläufe',
    examples: [
      {
        icon: MonitorCheck,
        title: 'Website-Wartung und Monitoring',
        body: 'Sie erhalten einen Hinweis, wenn die Website nicht erreichbar ist oder eine wichtige Aktualisierung ansteht.',
      },
      {
        icon: ListChecks,
        title: 'Interne Übergaben',
        body: 'Wenn eine Anfrage eingeht oder ein Schritt erledigt ist, landet eine kurze Notiz oder Aufgabe bei der richtigen Person.',
      },
    ],
  },
]

const slug = (t: string) =>
  'bereich-' + t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export function AutomationUseCases() {
  const [active, setActive] = useState(groups[0].title)
  useEffect(() => {
    const els = groups.map((g) => document.getElementById(slug(g.title))).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.getAttribute('data-group') || groups[0].title)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="einsatzbereiche" className="relative bg-off-white py-24 md:py-32" aria-labelledby="automation-examples-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Einsatzbereiche</Eyebrow>
            <h2 id="automation-examples-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl md:text-6xl">
              Beispiele aus dem Alltag.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-text-muted">
              Typische Abläufe für Selbstständige und kleine Betriebe – keine Standardpakete. Was bei Ihnen sinnvoll ist, klären wir im Analyse-Talk.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <nav aria-label="Einsatzbereiche" className="hidden lg:col-span-3 lg:block">
            <ul className="sticky top-28 flex flex-col gap-1">
              {groups.map((g, i) => {
                const on = active === g.title
                return (
                  <li key={g.title}>
                    <a
                      href={`#${slug(g.title)}`}
                      className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                        on ? 'bg-text-dark text-off-white' : 'text-text-muted hover:bg-text-dark/[0.04] hover:text-text-dark'
                      }`}
                    >
                      <span className={`text-xs tabular-nums ${on ? 'text-neon' : 'text-text-muted/70'}`}>{String(i + 1).padStart(2, '0')}</span>
                      {g.title}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-14 lg:col-span-9 md:gap-20">
            {groups.map((group, gi) => (
              <div key={group.title} id={slug(group.title)} data-group={group.title} className="scroll-mt-28">
                <Reveal>
                  <h3 className="mb-6 flex items-baseline gap-3 text-2xl font-bold tracking-[-0.02em] text-text-dark md:text-[1.75rem]">
                    <span className="text-sm font-semibold tabular-nums text-text-muted">{String(gi + 1).padStart(2, '0')}</span>
                    {group.title}
                  </h3>
                </Reveal>
                <div className="grid gap-4 md:grid-cols-2 md:gap-5">
                  {group.examples.map(({ icon: ExampleIcon, title, body, before, after }, i) => (
                    <Reveal key={title} delay={(i % 2) * 0.08}>
                      <article className="group flex h-full flex-col rounded-[24px] border border-text-dark/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.04),0_24px_48px_-36px_rgba(0,0,0,.3)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(0,0,0,.04),0_32px_64px_-36px_rgba(0,0,0,.4)] sm:p-7">
                        <span className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-text-dark text-neon transition-transform duration-500 group-hover:-rotate-6">
                          <ExampleIcon size={19} aria-hidden="true" />
                        </span>
                        <h4 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-text-dark">{title}</h4>
                        <p className="mt-2 text-[15px] leading-relaxed text-text-muted">{body}</p>
                        {before && after && (
                          <dl className="mt-auto grid gap-2 pt-5 text-sm leading-relaxed">
                            <div className="rounded-xl bg-warm-gray/70 px-4 py-3">
                              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">Vorher</dt>
                              <dd className="mt-0.5 text-text-dark/80">{before}</dd>
                            </div>
                            <div className="rounded-xl bg-text-dark px-4 py-3">
                              <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-neon">
                                <Check size={12} strokeWidth={3} aria-hidden="true" /> Nachher
                              </dt>
                              <dd className="mt-0.5 text-off-white/90">{after}</dd>
                            </div>
                          </dl>
                        )}
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Analyse-Talk ───────────────────────────────────────── */

const talkTopics = [
  'Wo Anfragen, Termine oder Wiederholungen heute Zeit kosten',
  'Welche Schritte schon gut laufen',
  'Was sich mit vertretbarem Aufwand automatisieren lässt – und was besser bei Ihnen bleibt',
]

const talkResults = [
  'Eine klare Einschätzung, welche ein oder zwei Abläufe den größten Nutzen hätten',
  'Die nächsten Schritte, falls Sie weitermachen möchten',
  'Keine Verpflichtung, etwas zu beauftragen',
]

export function AnalyseTalk() {
  return (
    <section id="analyse-talk" className="relative bg-warm-gray py-24 md:py-32" aria-labelledby="analyse-talk-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-neon p-7 text-text-dark shadow-[0_40px_90px_-50px_rgba(74,122,16,.9)] sm:p-10 lg:p-14">
            <GridPattern width={44} height={44} className="fill-transparent stroke-text-dark/[0.08] [mask-image:radial-gradient(600px_circle_at_100%_0%,#000,transparent_70%)]" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-text-dark px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-neon">
                  <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-hidden="true" /> Analyse-Talk
                </span>
                <h2 id="analyse-talk-heading" className="mt-6 text-balance text-[2.2rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl">
                  Erst verstehen, dann automatisieren.
                </h2>
                <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-text-dark/75">
                  Wir schauen uns Ihre Abläufe an – kein Standardpaket. Schreiben Sie kurz, worum es geht, oder rufen Sie an.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <OrbitCTA href="#kontakt" variant="dark">Analyse-Talk anfragen</OrbitCTA>
                  <a
                    href="tel:+4917620170133"
                    className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-text-dark/20 px-6 font-semibold transition-colors hover:bg-text-dark/5"
                  >
                    <Phone size={16} aria-hidden="true" /> 0176 20 17 01 33
                  </a>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:col-span-7">
                {[
                  { title: 'Was wir besprechen', items: talkTopics },
                  { title: 'Was Sie danach haben', items: talkResults },
                ].map(({ title, items }, i) => (
                  <div key={title} className="rounded-[24px] bg-text-dark p-6 text-off-white sm:p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">0{i + 1}</p>
                    <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                    <ul className="mt-5 flex flex-col gap-3.5">
                      {items.map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
                          <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-neon/15 text-neon">
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
