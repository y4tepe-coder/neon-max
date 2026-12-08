import Link from 'next/link'
import { CalendarDays, Mail } from 'lucide-react'
import { BookingCalendarEmbed } from '@/components/ui/booking-calendar-embed'
import styles from './HomeContact.module.css'
import { ContactActions } from '@/components/ui/contact-actions'
import { RadialLines } from '@/components/ui/radial-lines'
import ContactMessageForm from './ContactMessageForm'

export default function ClosingCTA({ automation = false, compact = false }: { automation?: boolean; compact?: boolean }) {
  if (compact) {
    return (
      <section id="kontakt" aria-labelledby="kontakt-heading" className={styles.section}>
        <div className={styles.intro}>
          <h2 id="kontakt-heading" className="studio-title text-balance">Ihre Website beginnt hier</h2>
          <nav aria-label="Kontaktweg wählen" className={styles.shortcuts}>
            <a href="#kontakt-telefon"><CalendarDays size={16} aria-hidden /> Zum Kalender</a>
            <a href="#kontakt-formular"><Mail size={16} aria-hidden /> Zum Formular</a>
          </nav>
        </div>
        <div className={styles.options}>
          <article className={styles.card} aria-labelledby="kontakt-telefon">
            <div className={styles.cardHead}>
              <CalendarDays className={styles.icon} aria-hidden />
              <div>
                <h3 id="kontakt-telefon" tabIndex={-1}>Telefonat buchen</h3>
                <p>Wählen Sie eine Uhrzeit. Ich rufe Sie an.</p>
              </div>
            </div>
            <div className={styles.calendar}><BookingCalendarEmbed appearance="card" /></div>
          </article>
          <article className={styles.card} aria-labelledby="kontakt-formular">
            <div className={styles.cardHead}>
              <Mail className={styles.icon} aria-hidden />
              <div>
                <h3 id="kontakt-formular" tabIndex={-1}>Nachricht schreiben</h3>
                <p>Erzählen Sie mir kurz von Ihrem Vorhaben. Ich antworte per E-Mail.</p>
              </div>
            </div>
            <div className={styles.form}>
              <ContactMessageForm labelledBy="kontakt-formular" topic="webdesign" appearance="light" />
            </div>
          </article>
        </div>
      </section>
    )
  }
  return (
    <section id="kontakt" data-nav-theme="dark" aria-labelledby="kontakt-heading"
      className="relative isolate overflow-hidden bg-[#0a0a0a] px-5 py-20 text-off-white sm:px-8 md:py-28">
      <RadialLines className="-z-10 opacity-60" color="rgba(197,247,79,.14)" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_60%,rgba(74,122,16,.22),transparent_65%)]" />
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="kontakt-heading" className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-[-.045em] sm:text-6xl md:text-7xl">
          Schreiben Sie <span className="text-neon">mir</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-pretty text-lg leading-relaxed text-white/75">
          {automation ? 'Was kostet Sie im Alltag Zeit?' : 'Was haben Sie vor?'} Schicken Sie mir ein paar Zeilen oder wählen Sie bei Calendly einen Termin. Ich rufe Sie an.
        </p>
        <ContactActions topic={automation ? 'automationen' : 'webdesign'} className="mx-auto mt-8 max-w-sm sm:max-w-none sm:justify-center" />
      </div>
    </section>
  )
}
