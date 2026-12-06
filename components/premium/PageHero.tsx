'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { GridPattern } from '@/components/ui/grid-pattern'
import { ease } from './Reveal'

/** Compact dark page header for sub pages – same gradient family as the home hero, without the WebGL canvas. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
}) {
  const reduced = useReducedMotion()
  const fade = (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 22, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: reduced ? 0 : 0.9, delay: reduced ? 0 : delay, ease },
  } as const)
  return (
    <section data-nav-theme="dark" className="relative isolate overflow-hidden bg-[#0A0A0A] pb-16 pt-36 text-off-white md:pb-24 md:pt-44">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 85% 120%, #4A7A10 0%, #1A2E04 38%, #0E1502 62%, #0A0A0A 85%)',
        }}
      />
      <div aria-hidden="true" className="neon-float absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(197,247,79,.18),transparent_65%)] blur-2xl" />
      <GridPattern width={56} height={56} className="-z-10 fill-transparent stroke-white/[0.05] [mask-image:radial-gradient(800px_circle_at_20%_0%,#000,transparent_70%)]" />
      <div className="neon-noise absolute inset-0 -z-10 opacity-[0.35]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.span {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-hidden="true" />
          {eyebrow}
        </motion.span>
        <motion.h1 {...fade(0.08)} className="mt-6 max-w-4xl text-balance text-[2.75rem] font-bold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          {title}
        </motion.h1>
        {intro && (
          <motion.p {...fade(0.16)} className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/65 md:text-xl">
            {intro}
          </motion.p>
        )}
        {children && <motion.div {...fade(0.24)} className="mt-9">{children}</motion.div>}
      </div>
    </section>
  )
}
