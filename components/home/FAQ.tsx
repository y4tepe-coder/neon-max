'use client'

import { useState, useRef, type ReactNode } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: 'Bauen Sie auch kleine Websites?',
    answer:
      'Ja. Wir richten den Umfang danach aus, was Sie zeigen möchten und was Ihre Kunden wissen müssen.',
  },
  {
    question: 'Was kostet meine Website?',
    answer:
      'Der Preis hängt davon ab, wie viele Seiten Sie brauchen und ob Funktionen wie eine Terminbuchung dazukommen. Sie erhalten ein Angebot, sobald klar ist, was Sie brauchen.',
  },
  {
    question: 'Muss ich schon Texte und Bilder haben?',
    answer:
      'Nein. Eine kurze Beschreibung Ihres Angebots reicht für den Anfang. Wir klären, was schon da ist und welche Texte oder Bilder noch fehlen.',
  },
  {
    question: 'Kann ich meine Website vorher sehen?',
    answer:
      'Ja. Sie bekommen eine Vorschau und können Änderungen besprechen. Online geht die Website erst nach Ihrer Freigabe.',
  },
  {
    question: 'Kann ich später Texte oder Bilder selbst ändern?',
    answer:
      'Wenn Sie Texte und Bilder selbst ändern möchten, können wir das von Anfang an einplanen.',
  },
]

export function FAQItem({ question, answer }: { question: string; answer: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border-light last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start justify-between gap-4 py-5 text-left cursor-pointer
                   hover:text-neon-dim transition-colors duration-200
                   focus-visible:outline-none focus-visible:text-neon-dim"
        aria-expanded={isOpen}
      >
        <span className="text-text-dark font-semibold text-base leading-snug">{question}</span>
        <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-warm-gray flex items-center justify-center transition-colors duration-200">
          {isOpen ? (
            <Minus size={14} className="text-neon-dim" aria-hidden="true" />
          ) : (
            <Plus size={14} className="text-text-muted" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* CSS grid trick: no JS-driven height animation → no lag */}
      <div
        className="grid transition-all duration-200 ease-in-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <div className="text-text-muted text-sm leading-relaxed pb-5 pr-8">
            {answer}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="fragen" className="section-pad bg-off-white" aria-labelledby="faq-heading">
      <div className="container-xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h2
              id="faq-heading"
              className="heading-section text-text-dark mb-5 text-balance"
            >
              Häufige Fragen
            </h2>
            <p className="mt-4 text-text-muted text-sm">
              Noch Fragen?{' '}
              <a
                href="#kontakt"
                className="text-neon-dim font-semibold underline underline-offset-4 hover:text-text-dark"
              >
                Kontakt aufnehmen
              </a>
            </p>
            <p className="mt-3 text-text-muted text-sm">
              <Link
                href="/faq"
                className="text-neon-dim font-semibold underline underline-offset-4 hover:text-text-dark"
              >
                Alle Fragen ansehen
              </Link>
            </p>
          </motion.div>

          {/* Right FAQ list */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl px-6 py-2 border border-border-light">
              {faqs.map((faq) => (
                <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
