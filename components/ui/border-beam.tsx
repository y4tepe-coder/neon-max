// Adapted from 21st.dev "Border Beam" by appica-dev – https://21st.dev/@appica-dev/components/border-beam
// A glowing comet that travels around the border of its (relative, rounded) parent.
// Pure CSS (offset-path), paused for prefers-reduced-motion.
import { cn } from '@/lib/utils'
import type { CSSProperties } from 'react'

type BorderBeamProps = {
  size?: number
  duration?: number
  delay?: number
  colorFrom?: string
  colorTo?: string
  borderWidth?: number
  className?: string
}

export function BorderBeam({
  size = 160,
  duration = 9,
  delay = 0,
  colorFrom = '#C5F74F',
  colorTo = 'rgba(197,247,79,0)',
  borderWidth = 1.5,
  className,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('neon-border-beam pointer-events-none absolute inset-0 rounded-[inherit]', className)}
      style={{ '--bb-width': `${borderWidth}px` } as CSSProperties}
    >
      <div
        className="neon-border-beam-comet absolute aspect-square"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          animationDuration: `${duration}s`,
          animationDelay: `-${delay}s`,
        } as CSSProperties}
      />
    </div>
  )
}
