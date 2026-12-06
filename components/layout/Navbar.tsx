'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, Phone, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/#leistungen', label: 'Leistungen' },
  { href: '/#ablauf', label: 'Ablauf' },
  { href: '/#projekte', label: 'Projekt' },
  { href: '/automationen', label: 'Automationen' },
  { href: '/faq', label: 'FAQ' },
]

export default function Navbar() {
  const pathname = usePathname()
  const clean = pathname.replace(/\/$/, '') || '/'
  const isAutomation = clean === '/automationen'
  const hasDarkHero = clean === '/' || isAutomation || clean === '/faq' || clean === '/kontakt'
  const hasContactSection = clean === '/' || isAutomation || clean === '/kontakt' || clean === '/faq'
  const contactHref = hasContactSection ? '#kontakt' : '/kontakt'
  const contactLabel = isAutomation ? 'Analyse-Talk anfragen' : 'Gespräch anfragen'
  const reduced = useReducedMotion()

  const [scrolled, setScrolled] = useState(false)
  const [overHero, setOverHero] = useState(hasDarkHero)
  const [open, setOpen] = useState(false)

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
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])

  const dark = overHero || open

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5">
        <motion.div
          initial={reduced ? false : { y: -16, opacity: 0 }}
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
            <a
              href="tel:+4917620170133"
              aria-label="Anrufen: +49 176 20 17 01 33"
              className={cn(
                'hidden h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors md:inline-flex',
                dark ? 'text-white/75 hover:bg-white/10 hover:text-white' : 'text-text-muted hover:bg-text-dark/[0.05] hover:text-text-dark',
              )}
            >
              <Phone size={15} aria-hidden="true" />
              <span className="hidden xl:inline">0176 20 17 01 33</span>
            </a>
            <Link
              href={contactHref}
              className="group hidden h-10 items-center gap-2 rounded-full bg-neon pl-4 pr-1.5 text-sm font-semibold text-text-dark shadow-[0_6px_24px_-8px_rgba(197,247,79,.7)] transition-colors hover:bg-neon-dim sm:inline-flex"
            >
              {contactLabel}
              <span className="grid h-7 w-7 place-items-center rounded-full bg-text-dark text-neon transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </Link>
            <button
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

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.25, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#0A0A0A] px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 lg:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 50% at 80% 0%, rgba(74,122,16,.45), transparent 70%)' }} />
            <nav className="relative flex flex-col" aria-label="Mobiles Menü">
              {[{ href: '/', label: 'Start' }, ...navLinks, { href: '/kontakt', label: 'Kontakt' }].map((l, i) => (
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
              <a href="tel:+4917620170133" className="flex h-14 items-center justify-center gap-2 rounded-full border border-white/15 text-base font-semibold text-off-white">
                <Phone size={17} aria-hidden="true" /> 0176 20 17 01 33
              </a>
              <p className="mt-4 text-center text-sm text-white/45">NEON BW · Leinfelden-Echterdingen</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
