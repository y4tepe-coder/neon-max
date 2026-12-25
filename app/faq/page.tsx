import { pageMeta } from '@/lib/search'
import type { Metadata } from 'next'
import ClosingCTA from '@/components/home/ClosingCTA'

import FaqList from './FaqList'
import { faqEntries } from './faq-data'

const title = 'Fragen zu 3D-Rundgängen und Webdesign'
const description =
  'Welche Unterlagen braucht ein 3D-Rundgang? Antworten zu Architekturvisualisierung, Wohnungsfindern, Webdesign und dem Projektablauf bei NEON BW.'
export const metadata: Metadata = pageMeta('/faq', title, description, 'villa')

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
      <section
        data-nav-theme="dark"
        className="bg-[#131512] px-[5.6vw] pb-[clamp(64px,6.3vw,130px)] pt-[clamp(138px,13vw,240px)] text-off-white"
      >
        <div className="mx-auto max-w-[1680px]">
          <p className="text-xs font-medium uppercase tracking-[.14em] text-[#d6d6ce]">
            Architekturvisualisierung &amp; Webdesign
          </p>
          <h1 className="mt-5 text-[clamp(3.5rem,7.75vw,9rem)] font-medium leading-[.96] tracking-[-.068em]">
            Häufige Fragen<span className="text-neon">.</span>
          </h1>
        </div>
      </section>

      <section className="bg-off-white py-16 md:py-24" aria-label="Fragen und Antworten">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FaqList />
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
