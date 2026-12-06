import type { Metadata } from 'next'
import ClosingCTA from '@/components/home/ClosingCTA'
import { PageHero } from '@/components/premium/PageHero'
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
  const count = faqGroups.reduce((n, g) => n + g.entries.length, 0)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="FAQ"
        title={<>Häufige <span className="text-neon">Fragen.</span></>}
        intro="Kurze Antworten zu Ablauf, Kosten und Technik – damit Sie schnell finden, was für Ihre Entscheidung wichtig ist."
      >
        <ul className="flex flex-wrap gap-2" aria-label="Themen">
          {faqGroups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="inline-flex min-h-[40px] items-center rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm font-medium text-white/80 backdrop-blur transition-colors hover:border-neon/50 hover:text-white"
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/45">{count} Fragen in {faqGroups.length} Themen</p>
      </PageHero>

      <section className="bg-off-white py-20 md:py-28" aria-label="Fragen und Antworten">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FaqGroups />
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
