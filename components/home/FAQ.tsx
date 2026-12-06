'use client'

// Layout after 21st.dev "Centered Accordion FAQ" (faqs-01) by ln-dev7
// https://21st.dev/@ln-dev7/components/faqs-01 – centered headline, accordion list, contact callout.
import { useId, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, MessageCircleQuestion, Plus } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/premium/Reveal'
import { cn } from '@/lib/utils'

const faqs = [
  { question: 'Bauen Sie auch kleine Websites?', answer: 'Ja. Der Umfang richtet sich danach, was Sie zeigen möchten und was Ihre Kundinnen und Kunden für eine Anfrage wissen müssen. Eine kleine, klare Website ist oft der bessere Start.' },
  { question: 'Was kostet meine Website?', answer: 'Der Preis hängt davon ab, wie viele Seiten Sie brauchen und ob Funktionen wie eine Terminbuchung dazukommen. Sie erhalten ein Angebot, sobald klar ist, was Sie brauchen.' },
  { question: 'Muss ich schon Texte und Bilder haben?', answer: 'Nein. Eine kurze Beschreibung Ihres Angebots reicht für den Anfang. Wir klären gemeinsam, was schon da ist und welche Texte oder Bilder noch fehlen.' },
  { question: 'Kann ich meine Website vorher sehen?', answer: 'Ja. Sie bekommen eine Vorschau und können Änderungen besprechen. Online geht die Website erst nach Ihrer Freigabe.' },
  { question: 'Kann ich später Texte oder Bilder selbst ändern?', answer: 'Wenn Sie Texte und Bilder selbst ändern möchten, planen wir das von Anfang an ein.' },
  { question: 'Brauche ich Automationen zwingend zur Website?', answer: 'Nein. Die Website steht für sich. Automationen kommen nur dazu, wenn sie Ihnen im Alltag wirklich Zeit sparen.' },
]

export function FAQItem({ question, answer, defaultOpen = false }: { question: string; answer: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="border-b border-text-dark/[0.08] last:border-0">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
        >
          <span className="text-base font-semibold leading-snug text-text-dark md:text-lg">{question}</span>
          <span
            className={cn(
              'grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]',
              open ? 'rotate-45 border-text-dark bg-text-dark text-neon' : 'border-text-dark/15 text-text-dark group-hover:border-text-dark/40',
            )}
          >
            <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pr-12 text-[15px] leading-relaxed text-text-muted md:text-base">{answer}</div>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="fragen" className="bg-off-white py-24 md:py-32" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-heading" className="mt-6 text-balance text-[2.3rem] font-bold leading-[1.02] tracking-[-0.035em] text-text-dark sm:text-5xl">
            Häufige Fragen
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-text-muted">Kurze Antworten auf das, was Gründer und Freelancer am häufigsten wissen wollen.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 rounded-[28px] border border-text-dark/[0.07] bg-white px-6 shadow-[0_30px_60px_-45px_rgba(0,0,0,.35)] md:px-9">
          {faqs.map((f, i) => (
            <FAQItem key={f.question} question={f.question} answer={f.answer} defaultOpen={i === 0} />
          ))}
        </Reveal>

        <Reveal delay={0.15} className="mt-5 flex flex-col gap-4 rounded-[24px] border border-text-dark/[0.07] bg-warm-gray p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-text-dark text-neon">
              <MessageCircleQuestion size={19} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-text-dark">Ihre Frage ist nicht dabei?</p>
              <p className="text-sm text-text-muted">Alle Antworten auf einer Seite – oder fragen Sie mich direkt.</p>
            </div>
          </div>
          <Link href="/faq" className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-text-dark px-5 text-sm font-semibold text-off-white transition-colors hover:bg-black">
            Alle Fragen ansehen
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
