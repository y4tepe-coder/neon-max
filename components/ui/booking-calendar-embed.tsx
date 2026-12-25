'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'

const bookingUrl = 'https://calendly.com/y4tepe/30min'

type Appearance = 'card' | 'page'

/** One event type for both the homepage and the standalone booking page. */
export function BookingCalendarEmbed({ appearance = 'page' }: { appearance?: Appearance }) {
  const compact = appearance === 'card'
  const viewport = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  // The contact tab is already an explicit user choice. On the direct
  // booking route, wait for the same intent before loading Calendly.
  const [opened, open] = useState(compact)
  const [src, setSrc] = useState('')
  const [height, setHeight] = useState<number>()
  const [details, setDetails] = useState(false)

  useEffect(() => {
    if (!opened) return
    const url = new URL(bookingUrl)
    url.search = new URLSearchParams({
      embed_domain: window.location.hostname,
      embed_type: 'Inline',
      hide_event_type_details: '1',
      locale: 'de',
      background_color: compact ? 'ffffff' : 'f8f7f4',
      text_color: '131313',
      primary_color: '426200',
    }).toString()

    function receive(event: MessageEvent) {
      if (event.origin !== url.origin || !frame.current || event.source !== frame.current.contentWindow)
        return
      if (event.data?.event === 'calendly.date_and_time_selected') {
        setDetails(true)
      } else if (
        event.data?.event === 'calendly.event_type_viewed' ||
        event.data?.event === 'calendly.event_scheduled'
      ) {
        setDetails(false)
      } else if (event.data?.event === 'calendly.page_height') {
        const value = event.data.payload?.height
        if (typeof value !== 'string' || !/^\d+(?:\.\d+)?px$/.test(value)) return
        setHeight(Math.max(320, Math.min(2800, Math.ceil(parseFloat(value)))))
      }
    }

    window.addEventListener('message', receive)
    let observer: IntersectionObserver | undefined
    if (compact && viewport.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setSrc(url.href)
            observer?.disconnect()
          }
        },
        { rootMargin: '180px 0px' },
      )
      observer.observe(viewport.current)
    } else {
      setSrc(url.href)
    }
    return () => {
      observer?.disconnect()
      window.removeEventListener('message', receive)
    }
  }, [compact, opened])

  useEffect(() => {
    if (compact || !src) return
    viewport.current?.focus({ preventScroll: true })
  }, [compact, src])

  const direct = (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={
        'inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline ' +
        (compact ? 'text-[#354d17]' : 'text-neon')
      }
    >
      Direkt bei Calendly öffnen <ArrowUpRight size={15} aria-hidden />
    </a>
  )
  // Keep the month in a compact, scrollable window. Give the details form
  // its reported height once a time is chosen. The frame remains mounted.
  const frameHeight = compact ? Math.min(height ?? 510, details ? 1500 : 510) : (height ?? 760)

  return (
    <div className="min-w-0">
      {!compact && (
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 sm:px-0">
          <p className="text-pretty text-base leading-relaxed text-white/75 sm:text-lg">
            Wählen Sie eine Uhrzeit. Ich rufe Sie an.
          </p>
          {direct}
        </div>
      )}
      <div
        ref={viewport}
        tabIndex={compact ? undefined : -1}
        role={compact ? undefined : 'region'}
        aria-label={compact ? undefined : 'Terminauswahl'}
        className={
          compact ? 'min-w-0 overflow-hidden rounded-2xl border border-[#d6d9cd] bg-white' : 'mt-4 sm:mt-6'
        }
      >
        {!opened ? (
          <div className="mt-8 flex flex-col items-start gap-5 border-t border-white/20 px-5 pt-8 sm:px-0">
            <button
              type="button"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-neon px-7 font-semibold text-[#151811] transition-colors hover:bg-white focus-visible:outline-offset-4 [@media(scripting:none)]:hidden"
              onClick={() => open(true)}
            >
              <CalendarDays aria-hidden size={19} />
              Freie Termine anzeigen
            </button>
            <p className="max-w-lg text-sm leading-relaxed text-white/75">
              Erst mit Ihrem Klick lädt der Kalender von Calendly. Dabei können Daten an Calendly übermittelt
              und Cookies gesetzt werden.{' '}
              <Link
                href="/datenschutz#calendly"
                prefetch={false}
                className="underline underline-offset-4 hover:text-white"
              >
                Datenschutz
              </Link>
            </p>
          </div>
        ) : src ? (
          <iframe
            ref={frame}
            title="Freie Telefontermine mit Yasin Tepe"
            src={src}
            referrerPolicy="origin"
            style={{ height: frameHeight }}
            className={'block w-full border-0 ' + (compact ? 'bg-white' : 'bg-off-white sm:rounded-2xl')}
          />
        ) : (
          <div
            role="status"
            className={
              'grid place-items-center px-5 text-sm [@media(scripting:none)]:hidden ' +
              (compact ? 'h-[510px] text-[#535a4b]' : 'min-h-52 text-white/70')
            }
          >
            Kalender wird geladen …
          </div>
        )}
        <noscript>
          <p className="px-5 py-3">Öffnen Sie den Kalender über den Link „Direkt bei Calendly öffnen“.</p>
        </noscript>
      </div>
      {compact ? (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">
          {direct}
          <Link
            href="/datenschutz#calendly"
            className="inline-flex min-h-11 items-center text-xs text-[#535a4b] underline underline-offset-4"
          >
            Datenschutz
          </Link>
        </div>
      ) : (
        opened && (
          <p className="mt-4 px-5 text-sm leading-relaxed text-white/60 sm:px-0">
            Die Terminbuchung läuft über Calendly.{' '}
            <Link href="/datenschutz#calendly" className="underline underline-offset-4 hover:text-white">
              Datenschutz
            </Link>
          </p>
        )
      )}
    </div>
  )
}
