import type { Metadata } from 'next'
import ClosingCTA from '@/components/home/ClosingCTA'
import { PageHero } from '@/components/premium/PageHero'
import FaqList from './FaqList'
import { faqEntries } from './faq-data'

export const metadata: Metadata = {
  title: 'Häufige Fragen',
  description: 'Kurze Antworten zu Ablauf, Kosten und Automationen bei NEON BW – Webdesign für Selbstständige in der Region Stuttgart.',
  alternates: { canonical: '/faq' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqEntries.map((entry) => ({
    '@type': 'Question',
    name: entry.question,
    acceptedAnswer: { '@type': 'Answer', text: entry.answer },
  })),
}

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="FAQ" title={<>Häufige <span className="text-neon">Fragen.</span></>} />

      <section className="bg-off-white py-16 md:py-24" aria-label="Fragen und Antworten">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FaqList />
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
