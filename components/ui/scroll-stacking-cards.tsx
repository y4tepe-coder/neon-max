'use client'
// Adapted from 21st.dev "Scroll Stacking Cards" (Project Deck) by aakashmehra
// https://21st.dev/@aakashmehra/components/scroll-stacking-cards
// Kept: the pinned stage, the single spring-smoothed progress value, the 3D lean/blur on arrival,
// the sinking deck and the reduced-motion fallback. Changed: cards take arbitrary content
// (NEON BW uses it for the project steps), the cut-out corner holds a label instead of a visit link,
// imports come from framer-motion (already in the project) instead of motion/react.
import { useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { MotionConfig, motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { cn } from '@/lib/utils'

export type DeckCard = {
  id: string
  /** Accessible summary of the card */
  label: string
  /** Text in the cut-out corner */
  corner?: ReactNode
  content: ReactNode
  /** Card background */
  background?: string
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const easeOut = (t: number) => 1 - (1 - t) ** 3
const ENTER = 0.72

function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1
  const span = Math.max(1, count - 1)
  return easeOut(clamp01((v * span - (j - 1)) / ENTER))
}

type DeckProps = {
  cards: DeckCard[]
  ground?: string
  className?: string
  header?: ReactNode
  ariaLabel?: string
}

const deckQuery = '(min-width: 860px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)'

function subscribeToViewport(notify: () => void) {
  const media = window.matchMedia(deckQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

const supportsPinnedDeck = () => window.matchMedia(deckQuery).matches
const usePlainListOnServer = () => false

export function StackingDeck({
  cards,
  ground = '#F8F7F4',
  className,
  header,
  ariaLabel = 'Ablauf',
}: DeckProps) {
  const pin = useSyncExternalStore(subscribeToViewport, supportsPinnedDeck, usePlainListOnServer)
  const stageHeight = `${Math.max(1, cards.length) * 100}svh`
  if (!pin) {
    // Render all steps in normal flow on small screens, during SSR and with reduced motion.
    return (
      <section data-neon-deck-flow className={cn('relative w-full px-4 pt-20 pb-16 sm:px-8 md:pt-24 lg:px-12', className)}
        style={{ background: ground, '--deck-height': stageHeight } as CSSProperties} aria-label={ariaLabel}>
        {/* The browser resolves URL fragments before hydration. Reserve the exact
            desktop scroll distance from the initial HTML, including slow loads. */}
        <style>{`@media ${deckQuery} { [data-neon-deck-flow] { min-height: var(--deck-height); } }`}</style>
        <noscript><style>{'[data-neon-deck-flow] { min-height: 0 !important; }'}</style></noscript>
        {header ? <div className="relative">{header}</div> : null}
        <div className="mx-auto mt-2 flex w-[min(100%,1180px)] flex-col gap-6">
          {cards.map((c) => (
            <article key={c.id} aria-label={c.label} className="relative overflow-hidden rounded-[28px] shadow-[0_50px_90px_-40px_rgba(10,12,20,0.55)] md:min-h-[25rem]" style={{ background: c.background ?? '#131313' }}>
              {c.content}
              {c.corner ? <Corner ground={ground}>{c.corner}</Corner> : null}
            </article>
          ))}
        </div>
      </section>
    )
  }

  return <PinnedDeck cards={cards} ground={ground} className={className} header={header} ariaLabel={ariaLabel} />
}

function PinnedDeck({ cards, ground, className, header, ariaLabel }: DeckProps & { ground: string }) {
  const deck = useRef<HTMLElement>(null)
  const count = cards.length
  const { scrollYProgress } = useScroll({ target: deck, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 380, damping: 48, mass: 0.35 })

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn('relative w-full', className)}
        style={{ height: `${Math.max(1, count) * 100}svh`, background: ground }}
        aria-label={ariaLabel}
      >
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-4 pt-20 pb-5 sm:px-8 md:pt-24 lg:px-12 [perspective:1800px]">
          {header ? <div className="relative z-0 shrink-0">{header}</div> : null}
          <div className="relative grid min-h-0 flex-1 place-items-center">
            {cards.map((c, i) => (
              <Card key={c.id} c={c} i={i} count={count} progress={progress} ground={ground} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}

function Card({ c, i, count, progress, ground }: {
  c: DeckCard; i: number; count: number; progress: MotionValue<number>; ground: string
}) {
  const above = (v: number) => {
    let n = 0
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count)
    return Math.min(3, n)
  }
  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 4}svh`)
  const rotateX = useTransform(progress, (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5)
  const scale = useTransform(progress, (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05)
  const filter = useTransform(progress, (v) => `blur(${((1 - arrived(i, v, count)) ** 2 * 12 + above(v) * 1.1).toFixed(2)}px)`)
  const dim = useTransform(progress, (v) => above(v) * 0.18)

  return (
    <motion.article
      aria-label={c.label}
      className="col-start-1 row-start-1 h-full max-h-[min(640px,100%)] w-[min(100%,1180px)] origin-[50%_25%] will-change-[transform,filter]"
      style={{ zIndex: i + 1, y, rotateX, scale, filter }}
    >
      <div
        className="relative h-full overflow-hidden rounded-[28px] shadow-[0_50px_90px_-40px_rgba(10,12,20,0.55)]"
        style={{ background: c.background ?? '#131313' }}
      >
        {c.content}
        {c.corner ? <Corner ground={ground}>{c.corner}</Corner> : null}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[#0A0C14]" style={{ opacity: dim }} />
      </div>
    </motion.article>
  )
}

function Corner({ ground, children }: { ground: string; children: ReactNode }) {
  const R = 18
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  )
  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <div className="rounded-tl-[20px] py-3 pr-5 pl-5 text-text-dark sm:py-4 sm:pl-7 sm:pr-7" style={{ background: ground }}>
        {children}
      </div>
    </div>
  )
}
