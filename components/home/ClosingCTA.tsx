'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Phone, Mail } from 'lucide-react'
import { HandWrittenTitle } from '@/components/ui/hand-writing-text'
import ContactMessageForm from './ContactMessageForm'

const address = 'mailto:y4tepe@gmail.com'

export default function ClosingCTA({ automation = false }: { automation?: boolean }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="kontakt" className="neon-home-contact py-16 md:py-24 bg-dark-bg overflow-hidden relative" aria-label={automation ? 'Kontakt für Automationen' : 'Kontakt zu NEON BW'}>
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(197,247,79,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(197,247,79,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #C5F74F 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-neon text-sm font-semibold uppercase tracking-widest">
            {automation ? 'Kontakt für Automationen' : 'Kontakt zu NEON BW'}
          </p>

          <HandWrittenTitle
            title={automation ? 'Was möchten Sie automatisieren?' : 'Fragen zu Ihrer Website?'}
            subtitle={automation
              ? 'Wir schauen gemeinsam, welche Routine Ihr Team abgeben kann.'
              : undefined}
          />

          <div className="mx-auto mt-4 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <Link
              href={`${address}?subject=${automation ? 'Anfrage%20zu%20Automationen' : 'Anfrage%20f%C3%BCr%20eine%20Website'}`}
              className="flex min-h-[72px] items-center gap-3 rounded-2xl bg-neon px-4 py-3 text-left text-text-dark hover:bg-neon-dim
                         transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-black/10">
                <Mail size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-bold">{automation ? 'Automation anfragen' : 'E-Mail schreiben'}</span>
                <span className="block break-words text-sm text-text-dark/80">y4tepe@gmail.com</span>
              </span>
            </Link>
            <Link
              href="tel:+4917620170133"
              className="flex min-h-[72px] items-center gap-3 rounded-2xl border border-white/20 bg-dark-card px-4 py-3 text-left text-off-white
                         hover:border-neon transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-neon/10 text-neon">
                <Phone size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-bold">Anrufen</span>
                <span className="block text-sm text-white/75">+49 176 20170133</span>
              </span>
            </Link>
          </div>

          <ContactMessageForm topic={automation ? 'automationen' : 'webdesign'} />
        </motion.div>
      </div>
    </section>
  )
}
