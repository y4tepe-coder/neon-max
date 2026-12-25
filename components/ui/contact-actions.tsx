import Link from 'next/link'
import { Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { OrbitCTA } from './orbit-cta'

export function ContactActions({ topic, className }: { topic?: 'webdesign' | 'automationen'; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center', className)}>
      <OrbitCTA href={topic === 'automationen' ? '#kontakt-telefon' : '/termin'}>Telefonat buchen</OrbitCTA>
      <Link href={topic === 'automationen' ? '#kontakt-formular' : '/kontakt'}
        className="btn-outline-light min-h-14 justify-center gap-2.5 px-6 text-base tracking-tight focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]">
        <Mail size={18} aria-hidden="true" /> Nachricht schreiben
      </Link>
    </div>
  )
}
