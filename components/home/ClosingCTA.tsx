'use client'

import { useEffect, useState, type KeyboardEvent } from 'react'
import { CalendarDays, Mail } from 'lucide-react'
import { BookingCalendarEmbed } from '@/components/ui/booking-calendar-embed'
import ContactMessageForm, { type ContactTopic } from './ContactMessageForm'
import styles from './HomeContact.module.css'

type ContactProps = { topic?: ContactTopic; standalone?: boolean }
const message = 'kontakt-formular'
const phone = 'kontakt-telefon'

export default function ClosingCTA({ topic = 'kontakt', standalone = false }: ContactProps) {
  const Heading = standalone ? 'h1' : 'h2'
  const [telephone, setTelephone] = useState(false)
  const [calendarOpened, setCalendarOpened] = useState(false)

  function show(id: string) {
    setTelephone(id === phone)
    if (id === phone) setCalendarOpened(true)
  }

  useEffect(() => {
    let frame = 0
    function follow(hash: string, direct = false) {
      const id = hash.slice(1)
      if (id !== 'kontakt' && id !== message && id !== phone) return
      show(id)
      cancelAnimationFrame(frame)
      // The menu may still have the main content inert in the click handler.
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(id === phone ? phone : message)
        target?.focus({ preventScroll: true })
        // Anchor the whole contact area. On mobile WebKit a button inside
        // the tab list may otherwise land halfway down the viewport.
        const still = direct || matchMedia('(prefers-reduced-motion: reduce)').matches
        document.getElementById('kontakt')?.scrollIntoView({ block:'start', behavior:still ? 'instant' : 'smooth' })
      })
    }
    function restore() {
      if (!location.hash) show(message)
      else follow(location.hash, true)
    }
    // Next <Link> updates history without a hashchange, even for in-page links.
    function navigate(event: MouseEvent) {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]')
      if (link && !link.target && link.origin === location.origin && link.pathname === location.pathname) {
        if (!['#kontakt', '#' + phone, '#' + message].includes(link.hash)) return
        event.preventDefault()
        if (location.hash !== link.hash) history.pushState(null, '', link.hash)
        follow(link.hash)
      }
    }
    restore()
    // WebKit may restore the fragment before the variable font or the
    // page above it has its final dimensions. Correct only the initial visit.
    const initial = location.hash
    let untouched = ['#kontakt', '#' + phone, '#' + message].includes(initial)
    const cancel = () => { untouched = false }
    const settle = () => {
      if (untouched && location.hash === initial) follow(initial, true)
    }
    const inputs = ['pointerdown','touchstart','wheel','keydown']
    if (untouched) {
      inputs.forEach(event => window.addEventListener(event, cancel, { passive:true }))
      document.fonts.ready.then(settle)
      window.addEventListener('load', settle, { once:true })
    }
    document.addEventListener('click', navigate, true)
    window.addEventListener('hashchange', restore)
    window.addEventListener('popstate', restore)
    return () => {
      cancel()
      inputs.forEach(event => window.removeEventListener(event, cancel))
      window.removeEventListener('load', settle)
      cancelAnimationFrame(frame)
      document.removeEventListener('click', navigate, true)
      window.removeEventListener('hashchange', restore)
      window.removeEventListener('popstate', restore)
    }
  }, [])

  function select(id: string) {
    show(id)
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id)
  }

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>) {
    // Manual activation keeps arrow-key exploration from requesting Calendly.
    if (!['Home', 'End', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const id = event.key === 'Home' ? message : event.key === 'End' ? phone :
      event.currentTarget.id === message ? phone : message
    document.getElementById(id)?.focus()
  }

  return (
    <section id="kontakt" aria-labelledby="kontakt-heading" data-nav-theme="light" className={styles.section}>
      {topic === '3d' && !standalone && <>
        <span id="projekt" aria-hidden className={styles.alias} />
        <span id="ueber-neon" aria-hidden className={styles.alias} />
      </>}
      <div className={styles.heading}>
        <Heading id="kontakt-heading" className={styles.title}>Kontakt<span aria-hidden /></Heading>
        <div className={styles.tabs} data-phone={telephone} role="tablist" aria-label="Kontaktweg">
          <button id={message} type="button" role="tab" aria-controls="nachricht" aria-selected={!telephone}
            tabIndex={telephone ? -1 : 0} onKeyDown={moveFocus} onClick={() => select(message)}>
            <Mail size={17} aria-hidden /><span>Nachricht<span className={styles.long}> schreiben</span></span>
          </button>
          <button id={phone} type="button" role="tab" aria-controls="telefonat" aria-selected={telephone}
            tabIndex={telephone ? 0 : -1} onKeyDown={moveFocus} onClick={() => select(phone)}>
            <CalendarDays size={17} aria-hidden /><span>Telefonat<span className={styles.long}> buchen</span></span>
          </button>
        </div>
      </div>
      <div id="nachricht" className={styles.form} role="tabpanel" aria-labelledby={message} hidden={telephone}>
        <ContactMessageForm key={topic} labelledBy={message} topic={topic} appearance="light" allowTopicChoice />
      </div>
      <div id="telefonat" role="tabpanel" aria-labelledby={phone} hidden={!telephone} className={styles.calendar}>
        {calendarOpened && <BookingCalendarEmbed appearance="card" />}
      </div>
      <noscript>
        <style>{'[role="tablist"][aria-label="Kontaktweg"] { display: none }'}</style>
        <a href="/termin" className="mt-4 inline-block underline">Telefonat buchen</a>
      </noscript>
    </section>
  )
}
