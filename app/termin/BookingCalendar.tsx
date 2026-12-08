import { Clock } from 'lucide-react'
import { BookingCalendarEmbed } from '@/components/ui/booking-calendar-embed'

export default function BookingCalendar() {
  return (
    <div className="mx-auto max-w-[1020px]">
      <div className="px-5 sm:px-0">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-white/75">
          <Clock size={15} className="text-neon" aria-hidden /> 30 Minuten mit Yasin Tepe
        </p>
        <h1 id="termin-title" className="mt-3 text-balance text-4xl font-bold leading-[1.05] tracking-[-.045em] sm:text-5xl">
          Telefonat <span className="text-neon">buchen</span>
        </h1>
      </div>
      <BookingCalendarEmbed appearance="page" />
    </div>
  )
}
