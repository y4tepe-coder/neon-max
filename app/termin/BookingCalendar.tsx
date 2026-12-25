import { Clock } from 'lucide-react'
import { BookingCalendarEmbed } from '@/components/ui/booking-calendar-embed'

export default function BookingCalendar() {
  return (
    <div className="mx-auto max-w-[1020px]">
      <div className="px-5 sm:px-0">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-white/75">
          <Clock size={15} className="text-neon" aria-hidden /> 30 Minuten mit Yasin Tepe
        </p>
        <h1 id="termin-title" className="mt-4 text-balance text-[clamp(3.25rem,5.7vw,6.5rem)] font-medium leading-none tracking-[-.059em]">
          Telefonat buchen<span className="text-neon">.</span>
        </h1>
      </div>
      <BookingCalendarEmbed appearance="page" />
    </div>
  )
}
