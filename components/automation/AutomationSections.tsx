'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight, BellRing, Bot, CalendarCheck, ClipboardList, FileText, FlaskConical,
  FolderOpen, Handshake, Inbox, Lightbulb, ListChecks, MailCheck, Mails,
  MonitorCheck, Newspaper, Phone, PhoneForwarded, Share2, Sparkles, Star, UserPlus, Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const easeOut = [0.16, 1, 0.3, 1] as const

function useFadeUp() {
  const reduced = useReducedMotion()
  return (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: reduced ? 0 : 0.55, delay: reduced ? 0 : delay, ease: easeOut },
  } as const)
}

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
  const fadeUp = useFadeUp()
  return (
    <section id="ablauf" className="section-pad bg-off-white" aria-labelledby="ablauf-heading">
      <div className="container-xl">
        <motion.div {...fadeUp()} className="max-w-3xl mb-9 md:mb-14">
          <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-4">Ablauf</p>
          <h2 id="ablauf-heading" className="heading-section text-text-dark mb-5 text-balance">
            So läuft ein Automations-Projekt ab
          </h2>
          <p className="text-body">
            Viele Anfragen, Termine und Erinnerungen laufen immer gleich ab. Diese Schritte lassen sich so einrichten,
            dass sie zuverlässig im Hintergrund laufen. Sie sehen und geben alles frei, bevor etwas in Ihrem Alltag startet.
          </p>
        </motion.div>

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {processSteps.map(({ icon: StepIcon, title, body }, i) => (
            <motion.li
              key={title}
              {...fadeUp(i * 0.06)}
              className="rounded-2xl border border-border-light bg-white p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon/15 text-neon-dim">
                  <StepIcon size={19} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-text-muted">Schritt {i + 1}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug text-text-dark mb-2">{title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{body}</p>
            </motion.li>
          ))}
        </ol>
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

export function AutomationUseCases() {
  const fadeUp = useFadeUp()
  return (
    <section id="einsatzbereiche" className="section-pad bg-off-white" aria-labelledby="automation-examples-heading">
      <div className="container-xl">
        <motion.div {...fadeUp()} className="max-w-3xl mb-10 md:mb-14">
          <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-4">Einsatzbereiche</p>
          <h2 id="automation-examples-heading" className="heading-section text-text-dark mb-5 text-balance">
            Beispiele aus dem Alltag
          </h2>
          <p className="text-body">
            Typische Abläufe für Selbstständige, kleine Betriebe und Website-Projekte – keine Standardpakete.
            Was bei Ihnen sinnvoll ist, klären wir im Analyse-Talk.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12 md:gap-16">
          {groups.map((group) => (
            <div key={group.title}>
              <motion.h3 {...fadeUp()} className="heading-card text-text-dark mb-5 flex items-center gap-3">
                <span className="h-px w-6 bg-neon-dim" aria-hidden="true" />
                {group.title}
              </motion.h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {group.examples.map(({ icon: ExampleIcon, title, body, before, after }, i) => (
                  <motion.article
                    key={title}
                    {...fadeUp(i * 0.05)}
                    className="flex flex-col rounded-2xl border border-border-light bg-white p-6 card-hover"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-neon/15 text-neon-dim">
                      <ExampleIcon size={19} aria-hidden="true" />
                    </div>
                    <h4 className="text-lg font-semibold leading-snug text-text-dark mb-2">{title}</h4>
                    <p className="text-text-muted text-sm sm:text-base leading-relaxed">{body}</p>
                    {before && after && (
                      <dl className="mt-5 grid gap-2 border-t border-border-light pt-4 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-semibold text-text-dark">Vorher: </dt>
                          <dd className="inline text-text-muted">{before}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-text-dark">Nachher: </dt>
                          <dd className="inline text-text-muted">{after}</dd>
                        </div>
                      </dl>
                    )}
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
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
  const fadeUp = useFadeUp()
  return (
    <section id="analyse-talk" className="section-pad bg-warm-gray" aria-labelledby="analyse-talk-heading">
      <div className="container-xl">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
          <motion.div {...fadeUp()} className="lg:col-span-2">
            <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-4">Analyse-Talk</p>
            <h2 id="analyse-talk-heading" className="heading-section text-text-dark mb-5 text-balance">
              Der Analyse-Talk für Ihr Unternehmen
            </h2>
            <p className="text-body mb-8">
              Im Analyse-Talk schauen wir uns Ihren Betrieb an – nicht ein Standardpaket.
              Schreiben Sie kurz, worum es geht, oder rufen Sie an.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="#kontakt" className="btn-primary justify-center whitespace-nowrap">
                Analyse-Talk anfragen
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href="tel:+4917620170133"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border-light bg-white px-6 py-3.5 font-semibold text-text-dark transition-colors hover:border-neon-dim"
              >
                <Phone size={16} aria-hidden="true" />
                +49 176 20 17 01 33
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-3 grid gap-4 md:grid-cols-2 md:gap-5">
            {[
              { title: 'Was wir besprechen', items: talkTopics },
              { title: 'Was Sie danach haben', items: talkResults },
            ].map(({ title, items }, i) => (
              <motion.div
                key={title}
                {...fadeUp(i * 0.08)}
                className="rounded-2xl border border-border-light bg-white p-6"
              >
                <h3 className="text-lg font-semibold text-text-dark mb-4">{title}</h3>
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm sm:text-base leading-relaxed text-text-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-dim" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
