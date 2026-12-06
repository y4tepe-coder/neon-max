'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { GradientWave } from '@/components/ui/gradient-wave'

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
})

export default function Hero({ automation = false }: { automation?: boolean }) {
  return (
    <section
      className="neon-home-hero relative min-h-screen flex items-center overflow-hidden"
      id="start"
      style={{ background: '#0A1400' }}
      aria-label="Einstieg"
    >
      {/* Animated green blurred WebGL gradient background (restored from the original hero, commit fa3b3f8) */}
      <GradientWave
        colors={['#0a0a0a', '#0e1502', '#1a2e04', '#4a7a10', '#0a0a0a']}
        shadowPower={7}
        darkenTop={false}
        noiseFrequency={[0.00012, 0.00025]}
        deform={{ incline: 0.25, noiseAmp: 90, noiseFlow: 1.0, noiseSeed: 8 }}
      />

      {/* Text-protection overlay: darkens content side for readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.65) 40%, rgba(10,10,10,0.2) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Neon radial glow – right side */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 70% at 85% 50%, rgba(197,247,79,0.13) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle top-left glow */}
      <div
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none blur-3xl"
        style={{ background: 'rgba(197,247,79,0.05)' }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="neon-home-hero-content relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-24">

        {/* Badge is reserved for the separate automation page. */}
        {automation && <motion.div {...fadeUp(0)}>
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest border mb-10 neon-home-hero-badge"
            style={{
              background:  'rgba(197,247,79,0.08)',
              borderColor: 'rgba(197,247,79,0.25)',
              color:       '#C5F74F',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#C5F74F' }}
              aria-hidden="true"
            />
            FÜR KLEINE BETRIEBE
          </span>
        </motion.div>}

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.1)}
          className="neon-home-hero-title font-bold leading-[1.08] tracking-tight"
          style={{ fontSize: 'clamp(2.25rem, 7vw, 5.5rem)', color: '#F8FAFC' }}
        >
          {automation ? 'Abläufe' : 'Webdesign für'}
          <br />
          <span style={{ color: '#C5F74F' }}>{automation ? 'automatisieren.' : 'Selbstständige.'}</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          {...fadeUp(0.2)}
          className="neon-home-hero-subtitle mt-6 md:mt-7 text-base md:text-xl leading-relaxed max-w-2xl"
          style={{ color: 'rgba(248,250,252,0.79)' }}
        >
          {automation
            ? 'Weniger Routine bei Anfragen, Terminen und Rückrufen.'
            : 'Aus Leinfelden-Echterdingen, in der Region Stuttgart.'}
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.3)}
          className="neon-home-hero-actions mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="#kontakt"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-bold transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 active:scale-95"
            style={{
              background: '#C5F74F',
              color:      '#111111',
              boxShadow:  '0 4px 28px rgba(197,247,79,0.3)',
            }}
          >
            {automation ? 'Automation besprechen' : 'Website anfragen'}
            <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <Link
            href={automation ? '#telefonbeispiel' : '#projekte'}
            className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold border transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            style={{
              borderColor: 'rgba(248,250,252,0.2)',
              color:       'rgba(248,250,252,0.75)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(197,247,79,0.5)'
              e.currentTarget.style.color = '#C5F74F'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(248,250,252,0.2)'
              e.currentTarget.style.color = 'rgba(248,250,252,0.75)'
            }}
          >
            {automation ? 'Telefonbeispiel ansehen' : 'Projekt ansehen'}
          </Link>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="neon-home-scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 mx-auto"
          style={{ background: 'linear-gradient(to bottom, rgba(197,247,79,0.4), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
