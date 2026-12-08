'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { OrbitCTA } from '@/components/ui/orbit-cta'

const navLinks = [
  { href: '/#leistungen', label: 'Leistungen' },
  { href: '/#ablauf', label: 'Ablauf' },
  { href: '/automationen', label: 'Automationen' },
]

export default function Navbar() {
  const pathname = usePathname()
  const clean = pathname.replace(/\/$/, '') || '/'
  const isAutomation = clean === '/automationen'
  const booking = clean === '/termin'
  const hasDarkHero = clean === '/' || isAutomation || clean === '/faq' || clean === '/kontakt' || booking
  const writing = clean === '/kontakt'
  const writeHref = clean === '/' ? '/#kontakt' : isAutomation ? '/kontakt?thema=automationen' : '/kontakt'
  const contactHref = booking ? writeHref : clean === '/' ? '/#kontakt-telefon' : '/termin'
  const contactLabel = booking ? 'Nachricht schreiben' : 'Telefonat buchen'
  const reduced = useReducedMotion()

  const [scrolled, setScrolled] = useState(false)
  const [overHero, setOverHero] = useState(hasDarkHero)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const menuPanel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      // pick the nav theme from the section currently under the bar (data-nav-theme="dark")
      const hit = document
        .elementsFromPoint(window.innerWidth / 2, 40)
        .map((el) => (el as HTMLElement).closest('[data-nav-theme]'))
        .find((el) => el && !el.closest('header'))
      setOverHero(hit ? hit.getAttribute('data-nav-theme') === 'dark' : false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [hasDarkHero])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return

    const root = document.documentElement
    const previousOverflow = root.style.overflow
    const background = Array.from(document.querySelectorAll<HTMLElement>('main:not([inert]), footer:not([inert])'))
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        menuButton.current?.focus({ preventScroll: true })
      }
      if (event.key !== 'Tab') return
      const firstLink = menuButton.current?.closest('header')?.querySelector('a')
      const menuLinks = menuPanel.current?.querySelectorAll<HTMLAnchorElement>('a[href]')
      const lastLink = menuLinks?.[menuLinks.length - 1]
      if (event.shiftKey && firstLink && document.activeElement === firstLink && lastLink) {
        event.preventDefault()
        lastLink.focus()
      } else if (!event.shiftKey && lastLink && document.activeElement === lastLink && firstLink) {
        event.preventDefault()
        firstLink.focus()
      }
    }

    root.style.overflow = 'hidden'
    background.forEach((element) => { element.inert = true })
    desktop.addEventListener('change', closeOnDesktop)
    document.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = previousOverflow
      background.forEach((element) => { element.inert = false })
      desktop.removeEventListener('change', closeOnDesktop)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const dark = overHero || open

  return (
    <>
      <header
        onClickCapture={(event) => {
          if (open && event.target instanceof Element && event.target.closest('a')) setOpen(false)
        }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5">
        <motion.div
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            'mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-500 md:h-16 md:pl-6',
            dark
              ? scrolled || open
                ? 'border border-white/10 bg-[#0d0d0d]/70 shadow-[0_10px_40px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl'
                : 'border border-white/[0.06] bg-white/[0.03] backdrop-blur-md'
              : 'border border-black/[0.06] bg-off-white/80 shadow-[0_10px_40px_-24px_rgba(0,0,0,.35)] backdrop-blur-xl',
          )}
        >
          <Link href="/" className="group flex items-baseline gap-0.5" aria-label="NEON BW – Startseite">
            <span className={cn('text-[22px] font-extrabold leading-none tracking-tight transition-colors md:text-[24px]', dark ? 'text-off-white' : 'text-text-dark')}>
              NEON
            </span>
            <span className={cn('text-[22px] font-extrabold leading-none tracking-tight md:text-[24px]', dark ? 'text-neon' : 'text-text-dark')}>
              .BW
            </span>
            {!dark && <span className="ml-0.5 h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-neon ring-1 ring-text-dark/10" aria-hidden="true" />}
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
            {navLinks.map((l) => {
              const active = l.href === clean
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    dark ? 'text-white/70 hover:text-white' : 'text-text-muted hover:text-text-dark',
                    active && (dark ? 'bg-white/10 text-white' : 'bg-text-dark/[0.06] text-text-dark'),
                  )}
                >
                  {l.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <OrbitCTA
              href={writing ? '/termin' : writeHref}
              variant="light"
              size="md"
              className="shrink-0 gap-1 border border-black/15 pl-3 sm:gap-2 sm:pl-5"
            >
              {writing ? 'Telefonat buchen' : 'Kontakt'}
            </OrbitCTA>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                'grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden',
                dark ? 'text-off-white hover:bg-white/10' : 'text-text-dark hover:bg-text-dark/[0.06]',
              )}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </motion.div>
      </header>

      <div ref={(element) => { if (element) element.inert = !open }} className={open ? undefined : 'pointer-events-none'}>
        <AnimatePresence>
          {open && (
            <motion.div
              ref={menuPanel}
              id="mobile-menu"
              initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
              transition={{ duration: 0.55, ease: [0.65, 0, 0.25, 1] }}
              className="fixed inset-0 z-40 overflow-y-auto bg-[#0A0A0A] px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 lg:hidden"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 50% at 80% 0%, rgba(74,122,16,.45), transparent 70%)' }} />
              <nav className="relative flex flex-col" aria-label="Mobiles Menü">
                {[{ href: '/', label: 'Start' }, ...navLinks].map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduced ? 0 : 0.12 + i * 0.045, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-white/[0.08] py-4 text-[1.65rem] font-semibold tracking-tight text-off-white active:text-neon"
                    >
                      {l.label}
                      <ArrowRight size={20} className="text-white/30" aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : 0.45, duration: 0.45 }}
                className="relative mt-10 flex flex-col gap-3"
              >
                <Link
                  href={contactHref}
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center justify-center gap-2 rounded-full bg-neon text-base font-semibold text-text-dark"
                >
                  {contactLabel}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                {!booking && !writing && (
                  <Link href={clean === '/' ? '/#kontakt-formular' : writeHref} onClick={() => setOpen(false)}
                    className="flex h-14 items-center justify-center rounded-full border border-white/25 text-base font-semibold text-off-white">
                    Nachricht schreiben
                  </Link>
                )}
                <p className="mt-4 text-center text-sm text-white/45">NEON BW · Leinfelden-Echterdingen</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
