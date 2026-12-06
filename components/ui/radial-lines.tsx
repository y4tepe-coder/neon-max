// Adapted from 21st.dev "Radial Lines" by designali-in – https://21st.dev/@designali-in/components/radial-lines
// Rebuilt for NEON BW: thin lines radiating from a centre, all inline styles, no dependencies.
import { cn } from '@/lib/utils'

type RadialLinesProps = {
  count?: number
  color?: string
  thickness?: number
  length?: string
  className?: string
  /** CSS mask so the lines fade out towards the edges */
  fade?: boolean
}

export function RadialLines({
  count = 96,
  color = 'rgba(197,247,79,0.18)',
  thickness = 1,
  length = '140vmax',
  className,
  fade = true,
}: RadialLinesProps) {
  const mask = 'radial-gradient(circle at center, #000 0%, rgba(0,0,0,.6) 30%, transparent 68%)'
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      style={fade ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
    >
      <div className="absolute left-1/2 top-1/2">
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className="absolute left-0 top-0 origin-left"
            style={{
              width: length,
              height: thickness,
              background: `linear-gradient(90deg, ${color}, transparent 80%)`,
              transform: `rotate(${(360 / count) * i}deg)`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
