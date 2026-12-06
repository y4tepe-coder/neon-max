'use client'

import { Mail, MapPin } from 'lucide-react'
import ContactMessageForm from './ContactMessageForm'
import { RadialLines } from '@/components/ui/radial-lines'
import { GlossyCallButton } from '@/components/ui/glossy-call-button'
import { Eyebrow, Reveal } from '@/components/premium/Reveal'

export default function ClosingCTA({ automation = false, headingLevel = 2 }: { automation?: boolean; headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? 'h1' : 'h2'
  return (
    <section id="kontakt" data-nav-theme="dark" className="relative isolate overflow-hidden bg-[#0A0A0A] py-24 text-off-white md:py-32" aria-labelledby="kontakt-heading">
      <RadialLines className="-z-10 opacity-70" count={120} color="rgba(197,247,79,0.16)" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'radial-gradient(ellipse 50% 40% at 50% 45%, rgba(74,122,16,.35), transparent 70%)' }} />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <Eyebrow dark>{automation ? 'Analyse-Talk' : 'Kontakt'}</Eyebrow>
          <H id="kontakt-heading" className="mt-6 text-balance text-[2.5rem] font-bold leading-[1] tracking-[-0.04em] sm:text-6xl md:text-7xl">
            {automation ? (
              <>Was möchten Sie <span className="text-neon">abgeben?</span></>
            ) : (
              <>Lassen Sie uns über Ihre <span className="text-neon">Website</span> sprechen.</>
            )}
          </H>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-white/65">
            {automation
              ? 'Schreiben Sie kurz, welche Abläufe Sie Zeit kosten. Wir schauen gemeinsam, welche Routine Sie abgeben können.'
              : 'Erzählen Sie mir kurz von Ihrem Vorhaben. Sie bekommen eine persönliche Antwort von mir.'}
          </p>
          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
            <GlossyCallButton label="0176 20 17 01 33" />
            <a href="mailto:y4tepe@gmail.com" className="inline-flex items-center gap-2 text-base font-medium text-white/70 underline-offset-[6px] transition-colors hover:text-white hover:underline">
              <Mail size={17} aria-hidden="true" /> y4tepe@gmail.com
            </a>
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-white/45">
            <MapPin size={14} className="text-neon" aria-hidden="true" /> NEON BW · Leinfelden-Echterdingen, Region Stuttgart
          </p>
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-6">
          <ContactMessageForm topic={automation ? 'automationen' : 'webdesign'} />
        </Reveal>
      </div>
    </section>
  )
}
