import { pageMeta } from '@/lib/search'
import type { Metadata } from 'next'

import BookingCalendar from './BookingCalendar'

const title = 'Telefonat mit Yasin Tepe buchen'
const description =
  'Wählen Sie einen Termin für ein 30-minütiges Telefonat. Yasin Tepe ruft Sie zur vereinbarten Zeit an.'
export const metadata: Metadata = pageMeta('/termin', title, description, 'villa')

export default function TerminPage() {
  return (
    <section
      data-nav-theme="dark"
      aria-labelledby="termin-title"
      className="relative isolate min-h-[85svh] overflow-hidden bg-[#131512] pb-16 pt-32 text-off-white sm:px-8 md:pt-40"
    >
      <BookingCalendar />
    </section>
  )
}
