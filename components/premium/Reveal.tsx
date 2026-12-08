'use client'

import { useEffect, useRef, type CSSProperties, type HTMLAttributes } from 'react'

export const ease = [0.16, 1, 0.3, 1] as const

/** Keep the content readable before hydration, without JavaScript and while tabbing. */
export function Reveal({ delay = 0, y = 16, className = '', children, style, ...rest }: HTMLAttributes<HTMLDivElement> & { delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window) || element.getBoundingClientRect().top < window.innerHeight) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.entered = 'true'
      observer.disconnect()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={`neon-reveal ${className}`} style={{ ...style, '--entry-y': `${y}px`, '--entry-delay': `${delay}s` } as CSSProperties} {...rest}>
      {children}
    </div>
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
