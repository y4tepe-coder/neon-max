import type { Metadata } from 'next'
import ContactMessageForm from '@/components/home/ContactMessageForm'
import { RadialLines } from '@/components/ui/radial-lines'

export const metadata: Metadata = {
  title: 'Nachricht an Yasin Tepe',
  description: 'Schreiben Sie Yasin Tepe direkt zu Ihrer Website oder zu einer Automation.',
  alternates: { canonical: '/kontakt' },
}

export default async function KontaktPage({ searchParams }: { searchParams: Promise<{ thema?: string | string[] }> }) {
  const automation = (await searchParams).thema === 'automationen'
  return (
    <section id="kontakt" aria-labelledby="nachricht-title" data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-[#0a0a0a] px-4 pb-20 pt-28 text-off-white sm:px-8 md:pt-36">
      <RadialLines className="-z-10 opacity-60" color="rgba(197,247,79,.14)" />
      <div className="mx-auto max-w-2xl">
        <h1 id="nachricht-title" className="text-balance text-center text-4xl font-bold leading-[1.06] tracking-[-.045em] sm:text-6xl">
          Schreiben Sie <span className="text-neon">mir</span>
        </h1>
        <p className="mx-auto mb-7 mt-4 max-w-md text-pretty text-center text-base leading-relaxed text-white/75 sm:mb-9 sm:text-lg">
          {automation ? 'Welchen Arbeitsschritt würden Sie sich gern sparen?' : 'Was haben Sie vor? Ein paar Sätze genügen.'} Ich antworte Ihnen per E-Mail.
        </p>
        <ContactMessageForm labelledBy="nachricht-title" topic={automation ? 'automationen' : 'kontakt'} />
      </div>
    </section>
  )
}
