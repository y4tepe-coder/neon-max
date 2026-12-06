'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'

export const ease = [0.16, 1, 0.3, 1] as const

/** Fade/blur-up on first view. Respects prefers-reduced-motion. */
export function Reveal({ delay = 0, y = 26, className, children, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ' +
        (dark ? 'border-white/10 bg-white/[0.04] text-white/70' : 'border-text-dark/10 bg-white text-text-dark/70')
      }
    >
      <span className={'h-1.5 w-1.5 rounded-full ' + (dark ? 'bg-neon' : 'bg-text-dark')} aria-hidden="true" />
      {children}
    </span>
  )
}
