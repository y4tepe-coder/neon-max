'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { HandWrittenTitle } from '@/components/ui/hand-writing-text'
import ContactMessageForm from './ContactMessageForm'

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
              : 'Schreiben Sie mir kurz, worum es geht.'}
          />

          <ContactMessageForm topic={automation ? 'automationen' : 'webdesign'} />
          <p className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-white/75">
            <Phone size={15} aria-hidden="true" />
            Lieber direkt sprechen?
            <Link href="tel:+4917620170133" className="font-semibold text-off-white underline underline-offset-4 hover:text-neon">
              +49 176 20 17 01 33
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
