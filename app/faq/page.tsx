import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import FaqGroups from './FaqGroups'
import { faqGroups } from './faq-data'

export const metadata: Metadata = {
  title: 'Häufige Fragen',
  description: 'Kurze Antworten zu Ablauf, Kosten, Datenschutz und Automationen bei NEON BW – Webdesign für Selbstständige in der Region Stuttgart.',
  alternates: { canonical: '/faq' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((group) =>
    group.entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  ),
}

export default function FaqPage() {
  return (
    <div className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-20 pb-12 md:pt-28 md:pb-16 bg-off-white">
        <div className="container-xl">
          <div className="max-w-3xl">
            <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-4">FAQ</p>
            <h1 className="heading-section text-text-dark mb-5 text-balance">Häufige Fragen</h1>
            <p className="text-body">
              Kurze Antworten zu Ablauf, Kosten und Technik – damit Sie schnell finden, was für Ihre Entscheidung wichtig ist.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28 bg-off-white" aria-label="Fragen und Antworten">
        <div className="container-xl">
          <FaqGroups />
        </div>
      </section>

      <section className="py-16 md:py-20 bg-dark-bg text-off-white" aria-labelledby="faq-kontakt-heading">
        <div className="container-xl text-center max-w-2xl">
          <h2 id="faq-kontakt-heading" className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Noch Fragen?</h2>
          <p className="text-white/75 mb-8">
            Schreiben Sie kurz, worum es geht, oder rufen Sie an. Sie sprechen direkt mit Yasin.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/kontakt" className="btn-primary justify-center">
              Kontakt aufnehmen
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href="tel:+4917620170133"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold text-off-white transition-colors hover:border-neon/60 hover:text-neon"
            >
              <Phone size={16} aria-hidden="true" />
              +49 176 20 17 01 33
            </a>
          </div>
          <p className="mt-5 text-sm text-white/55">
            <a href="mailto:y4tepe@gmail.com" className="underline underline-offset-4 hover:text-neon">y4tepe@gmail.com</a>
          </p>
        </div>
      </section>
    </div>
  )
}
