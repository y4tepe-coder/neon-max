'use client'
// Adapted from 21st.dev "Glossy Slider Call Button" by aloksivastava1025
// https://21st.dev/@aloksivastava1025/components/cue-glossy-slider-call-button
// Dark pill whose acid-green slider expands on hover, swapping a dotted arrow for a calendar icon.
import Link from 'next/link'
import { CalendarDays } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BookingButton({ className }: { className?: string }) {
  return (
    <Link
      href="/termin"
      className={cn(
        'neon-glossy-call group relative inline-flex h-14 min-w-[13.5rem] items-center overflow-hidden rounded-full p-1.5 pr-6',
        'bg-[linear-gradient(180deg,#2a2a2a,#121212)] text-off-white',
        'shadow-[inset_0_1px_0_rgba(255,255,255,.14),inset_0_-1px_0_rgba(0,0,0,.6),0_14px_30px_-12px_rgba(0,0,0,.8)] ring-1 ring-white/10',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon',
        className,
      )}
    >
      {/* slider */}
      <span
        aria-hidden="true"
        className="absolute inset-y-1.5 left-1.5 w-11 rounded-full transition-[width] duration-500 ease-[cubic-bezier(.65,0,.25,1)] group-hover:w-[calc(100%-0.75rem)] group-focus-visible:w-[calc(100%-0.75rem)]"
        style={{
          background: 'linear-gradient(180deg,#dcff86 0%,#C5F74F 45%,#9fd236 100%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.7), inset 0 -2px 4px rgba(60,90,0,.35), 0 0 22px rgba(197,247,79,.35)',
        }}
      />
      <span aria-hidden="true" className="relative z-10 grid h-11 w-11 shrink-0 place-items-center text-text-dark">
        {/* dotted arrow → calendar */}
        <svg viewBox="0 0 20 20" className="absolute h-5 w-5 transition-all duration-300 group-hover:scale-50 group-hover:opacity-0 group-focus-visible:scale-50 group-focus-visible:opacity-0">
          {[[4, 10], [7, 10], [10, 10], [13, 10], [16, 10], [13, 7], [13, 13], [10.5, 4.5], [10.5, 15.5]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.25" fill="currentColor" />
          ))}
        </svg>
        <CalendarDays size={19} strokeWidth={2.4} className="absolute scale-50 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" />
      </span>
      <span className="relative z-10 ml-3 whitespace-nowrap text-[15px] font-semibold tracking-tight transition-colors duration-300 group-hover:text-text-dark group-focus-visible:text-text-dark">
        Gespräch buchen
      </span>
    </Link>
  )
}
