'use client'

import Link from 'next/link'
import { BentoFeatures } from '@/components/ui/animated-bento-features'
import { OrbitCTA } from '@/components/ui/orbit-cta'
import { Eyebrow } from '@/components/premium/Reveal'

export default function ServicesOverview() {
  return (
    <div id="leistungen" data-nav-theme="dark" className="relative overflow-hidden bg-dark-bg py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(74,122,16,.28), transparent 70%)' }} />
      <BentoFeatures
        aria-labelledby="services-heading"
        className="!bg-transparent"
        eyebrow={<Eyebrow dark>Leistungen</Eyebrow>}
        heading={<span id="services-heading">Was Ihre Website <span className="text-neon">braucht.</span></span>}
        ids={{ connect: 'websites', performance: 'neuer-auftritt', action: 'kontaktwege', assets: 'inhalte', flow: 'automationen-kurz' }}
        features={{
          connect: { title: 'Neue Website', description: 'Klar, schnell, auf jedem Gerät.' },
          performance: { title: 'Website erneuern', description: 'Frischer Auftritt statt Staub.' },
          action: { title: 'Kontakt und Termine', description: 'Ein Klick zur Anfrage.' },
          assets: { title: 'Texte und Bilder', description: 'Nicht alles muss fertig sein.' },
          flow: { title: 'Automationen', description: 'Optional, wenn Sie Zeit sparen wollen.' },
        }}
        footer={
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <OrbitCTA href="#kontakt">Gespräch anfragen</OrbitCTA>
            <Link href="/automationen" className="text-base font-semibold text-white/70 underline-offset-[6px] transition-colors hover:text-white hover:underline">
              Automationen ansehen
            </Link>
          </div>
        }
      />
    </div>
  )
}
