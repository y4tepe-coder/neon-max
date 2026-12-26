// Adapted from 21st.dev "White Contact Orbit Button" by henriquegpb
// https://21st.dev/@henriquegpb/components/microkit-white-contact-orbit-button
// A pill whose arrow settles into a dark circular control on hover – here in NEON BW neon.
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type OrbitCTAProps = {
  href: string
  children: React.ReactNode
  variant?: 'neon' | 'light' | 'dark'
  size?: 'md' | 'lg'
  className?: string
}

const variants = {
  neon: 'bg-neon text-text-dark shadow-[0_10px_34px_-10px_rgba(197,247,79,.65)] hover:shadow-[0_14px_40px_-10px_rgba(197,247,79,.8)]',
  light: 'bg-off-white text-text-dark shadow-[0_10px_30px_-14px_rgba(0,0,0,.5)]',
  dark: 'bg-text-dark text-off-white shadow-[0_10px_30px_-14px_rgba(0,0,0,.6)]',
}
const orb = {
  neon: 'bg-text-dark text-neon',
  light: 'bg-text-dark text-off-white',
  dark: 'bg-neon text-text-dark',
}

export function OrbitCTA({ href, children, variant = 'neon', size = 'lg', className }: OrbitCTAProps) {
  const isExternal = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')
  const Comp = isExternal ? 'a' : Link
  return (
    <Comp
      {...(isExternal ? {} : { prefetch: false })}
      href={href}
      className={cn(
        'neon-orbit-cta group relative inline-flex items-center justify-between gap-3 rounded-full font-semibold tracking-tight',
        'motion-safe:transition-[box-shadow,transform] duration-300 ease-out motion-safe:active:scale-[.97]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]',
        size === 'lg' ? 'h-14 pl-7 pr-1.5 text-base' : 'h-11 pl-5 pr-1 text-sm',
        variants[variant],
        className,
      )}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          'relative grid place-items-center overflow-hidden rounded-full motion-safe:transition-transform duration-500 ease-[cubic-bezier(.65,0,.25,1)]',
          size === 'lg' ? 'h-11 w-11' : 'h-9 w-9',
          'scale-[.55] bg-transparent group-hover:scale-100 group-focus-visible:scale-100',
        )}
      >
        <span
          className={cn(
            'absolute inset-0 rounded-full opacity-0 motion-safe:transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100',
            orb[variant],
          )}
        />
        <ArrowRight
          size={size === 'lg' ? 18 : 16}
          strokeWidth={2.4}
          className={cn(
            'relative z-10 scale-[1.7] motion-safe:transition-all duration-500 ease-[cubic-bezier(.65,0,.25,1)] group-hover:scale-100 group-focus-visible:scale-100',
            variant === 'neon'
              ? 'group-hover:text-neon group-focus-visible:text-neon'
              : variant === 'dark'
                ? 'group-hover:text-text-dark group-focus-visible:text-text-dark'
                : 'group-hover:text-off-white group-focus-visible:text-off-white',
          )}
        />
      </span>
    </Comp>
  )
}
