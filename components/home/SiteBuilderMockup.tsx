'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, MousePointer2 } from 'lucide-react'
import { BorderBeam } from '@/components/ui/border-beam'

const ease = [0.16, 1, 0.3, 1] as const
const LAST = 7

/** Hängt Teile der Mock-Seite nacheinander ein – ohne echte Kunden, Namen oder Zahlen. */
function usePhase() {
  const reduced = useReducedMotion()
  const [t, setT] = useState(0)
  useEffect(() => {
    if (reduced) {
      setT(LAST)
      return
    }
    const id = window.setInterval(() => setT((v) => (v >= LAST + 3 ? 0 : v + 1)), 800)
    return () => window.clearInterval(id)
  }, [reduced])
  return { t, reduced: !!reduced }
}

function Piece({ at, t, reduced, className = '', children }: { at: number; t: number; reduced: boolean; className?: string; children?: React.ReactNode }) {
  const on = t >= at && t <= LAST + 2
  return (
    <motion.div
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 14, scale: on ? 1 : 0.97 }}
      transition={{ duration: reduced ? 0 : 0.6, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SiteBuilderMockup() {
  const { t, reduced } = usePhase()
  const cursorOn = t >= 3 && t <= 5
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.3, ease }}
      className="relative mx-auto w-full max-w-[640px]"
      role="img"
      aria-label="Animation: eine Website baut sich Stück für Stück auf, am Ende ist sie online"
    >
      <div className="neon-float-delayed relative rounded-[22px] border border-white/10 bg-[#101010]/90 p-1.5 shadow-[0_60px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(197,247,79,.06)] backdrop-blur">
        <BorderBeam size={220} duration={10} />
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 flex h-6 flex-1 items-center rounded-full bg-white/[0.06] px-3 text-[11px] font-medium text-white/50">ihre-website.de</span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#0b0b0b] p-4 sm:p-5">
          <Piece at={0} t={t} reduced={reduced} className="flex items-center justify-between">
            <span className="h-3 w-16 rounded-full bg-white/30" />
            <span className="flex items-center gap-2">
              <span className="h-2 w-8 rounded-full bg-white/12" />
              <span className="h-2 w-8 rounded-full bg-white/12" />
              <span className="h-2 w-8 rounded-full bg-white/12" />
              <span className="h-5 w-14 rounded-full bg-neon" />
            </span>
          </Piece>

          <div className="mt-5 grid grid-cols-5 gap-4 sm:mt-6">
            <div className="col-span-3 flex flex-col justify-center gap-2.5">
              <Piece at={1} t={t} reduced={reduced} className="flex flex-col gap-2.5">
                <span className="h-5 w-11/12 rounded-md bg-white/85" />
                <span className="h-5 w-7/12 rounded-md bg-neon" />
              </Piece>
              <Piece at={2} t={t} reduced={reduced} className="mt-1 flex flex-col gap-2">
                <span className="h-2 w-10/12 rounded-full bg-white/15" />
                <span className="h-2 w-8/12 rounded-full bg-white/15" />
              </Piece>
              <Piece at={3} t={t} reduced={reduced} className="mt-2">
                <span className="inline-block h-8 w-28 rounded-full bg-neon shadow-[0_8px_30px_-8px_rgba(197,247,79,.8)]" />
              </Piece>
            </div>
            <Piece at={4} t={t} reduced={reduced} className="col-span-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[linear-gradient(145deg,#1A2E04,#4A7A10)]">
                <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-neon/40 blur-2xl" />
                <span className="absolute bottom-3 left-3 right-3 h-8 rounded-lg bg-black/35 backdrop-blur" />
              </div>
            </Piece>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 sm:mt-5">
            {[5, 5.5, 6].map((at, i) => (
              <Piece key={i} at={Math.ceil(at)} t={t} reduced={reduced}>
                <div className="h-14 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:h-16">
                  <span className="block h-5 w-5 rounded-md bg-neon/80" />
                  <span className="mt-2 block h-1.5 w-8/12 rounded-full bg-white/15" />
                </div>
              </Piece>
            ))}
          </div>

          {(
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: cursorOn && !reduced ? 1 : 0, left: t >= 3 ? '24%' : '60%', top: t >= 3 ? '62%' : '30%' }}
              transition={{ duration: 0.9, ease }}
              className="pointer-events-none absolute left-0 top-0"
            >
              <MousePointer2 className="h-6 w-6 fill-white text-text-dark drop-shadow" />
            </motion.div>
          )}
        </div>
      </div>

      {/* phone */}
      <Piece at={6} t={t} reduced={reduced} className="absolute -bottom-9 -left-4 w-[26%] min-w-[104px] xl:-left-10">
        <div className="neon-float rounded-[24px] border border-white/15 bg-[#0b0b0b] p-1.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,.95)]">
          <div className="aspect-[9/16] overflow-hidden rounded-[18px] bg-[#101010] p-2.5">
            <span className="mx-auto block h-1 w-8 rounded-full bg-white/15" />
            <span className="mt-3 block h-2.5 w-3/4 rounded bg-white/80" />
            <span className="mt-1.5 block h-2.5 w-1/2 rounded bg-neon" />
            <span className="mt-3 block aspect-[4/3] rounded-lg bg-[linear-gradient(145deg,#1A2E04,#4A7A10)]" />
            <span className="mt-3 block h-6 w-full rounded-full bg-neon" />
            <span className="mt-2 block h-1.5 w-full rounded-full bg-white/12" />
            <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-white/12" />
          </div>
        </div>
      </Piece>

      {/* online chip */}
      <Piece at={LAST} t={t} reduced={reduced} className="absolute -right-2 -top-5 xl:-right-6">
        <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#141414]/95 py-2 pl-2.5 pr-4 text-[13px] font-medium text-off-white shadow-[0_20px_40px_-20px_rgba(0,0,0,.9)] backdrop-blur-md">
          <span className="relative grid h-6 w-6 place-items-center rounded-full bg-neon text-text-dark">
            <span className="neon-ping absolute inset-0 rounded-full bg-neon" />
            <Check size={13} strokeWidth={3} className="relative" aria-hidden="true" />
          </span>
          Online
        </div>
      </Piece>
    </motion.div>
  )
}
