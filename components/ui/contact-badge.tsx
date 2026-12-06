'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

/** Floating CTA for phones: appears after the hero, hides again at the contact section. */
export function PreviewContactBadge({ label = 'Gespräch anfragen' }: { label?: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const kontakt = document.getElementById('kontakt')
      const nearContact = kontakt ? kontakt.getBoundingClientRect().top < window.innerHeight * 0.9 : false
      const deck = document.getElementById('ablauf')
      const r = deck?.getBoundingClientRect()
      const inDeck = r ? r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5 : false
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearContact && !inDeck)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a
      href="#kontakt"
      aria-label={label}
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex h-14 -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-neon pl-6 pr-2 text-[15px] font-semibold text-text-dark shadow-[0_16px_40px_-12px_rgba(197,247,79,.7),0_0_0_1px_rgba(0,0,0,.08)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:hidden ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'
      }`}
    >
      {label}
      <span className="grid h-10 w-10 place-items-center rounded-full bg-text-dark text-neon">
        <ArrowRight size={17} strokeWidth={2.4} aria-hidden="true" />
      </span>
    </a>
  )
}
