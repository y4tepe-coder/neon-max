import type { Metadata } from 'next'
import { RadialLines } from '@/components/ui/radial-lines'
import BookingCalendar from './BookingCalendar'

export const metadata: Metadata = {
  title: 'Telefonat mit Yasin Tepe buchen',
  description: 'Wählen Sie einen Termin für ein 30-minütiges Telefonat. Yasin Tepe ruft Sie zur vereinbarten Zeit an.',
  alternates: { canonical: '/termin' },
}

export default function TerminPage() {
  return (
    <section data-nav-theme="dark" aria-labelledby="termin-title"
      className="relative isolate min-h-[85svh] overflow-hidden bg-[#0a0a0a] pb-16 pt-28 text-off-white sm:px-8 md:pt-32">
      <RadialLines className="-z-10 opacity-60" color="rgba(197,247,79,.14)" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(74,122,16,.22),transparent_65%)]" />
      <BookingCalendar />
    </section>
  )
}
