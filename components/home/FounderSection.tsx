'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function FounderSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="ueber-neon" className="section-pad bg-warm-gray" aria-labelledby="founder-heading">
      <div className="container-xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-3">
            Ihr Ansprechpartner
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h2
              id="founder-heading"
              className="text-3xl md:text-4xl font-bold text-text-dark leading-tight tracking-tight"
            >
              Yasin Tepe
            </h2>
            <div className="inline-flex items-center gap-1.5 bg-white border border-border-light rounded-xl px-3 py-1.5 shadow-sm">
              <MapPin size={12} className="text-neon-dim" aria-hidden="true" />
              <span className="text-text-dark font-semibold text-xs">Leinfelden-Echterdingen</span>
            </div>
          </div>

          <p className="text-neon-dim font-semibold text-base mb-5">NEON BW Webdesign</p>

          <div className="space-y-4 text-text-muted text-base leading-relaxed mb-6">
            <p>
              Bei NEON BW sprechen Sie direkt mit mir. Ich gestalte Websites für Selbstständige und kleine Unternehmen. Gemeinsam schauen wir, was Ihre Kundinnen und Kunden auf Ihrer Website finden sollen. Sie sehen den Entwurf, bevor etwas online geht.
            </p>
          </div>

          <div>
            <Link
              href="#kontakt"
              className="inline-flex items-center gap-2 bg-neon text-text-dark font-semibold px-6 py-3 rounded-full
                         hover:bg-neon-dim transition-all duration-200 cursor-pointer text-sm"
            >
              Mit mir Kontakt aufnehmen
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
