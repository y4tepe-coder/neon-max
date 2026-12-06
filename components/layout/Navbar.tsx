'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

const leistungenItems = [
  { href: '/#websites', label: 'Neue Website' },
  { href: '/#neuer-auftritt', label: 'Website erneuern' },
  { href: '/#mobile-websites', label: 'Für Handy und Computer' },
  { href: '/#kontaktwege', label: 'Kontakt und Termine' },
]

const navLinks = [
  { href: '/#fuer-wen', label: 'Für wen' },
  { href: '/#projekte', label: 'Projekt' },
  { href: '/#ueber-neon', label: 'Über uns' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const [isLeistungenOpen, setIsLeistungenOpen] = useState(false)
  const [isMobileLeistungenOpen, setIsMobileLeistungenOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()
  const isAutomation = pathname.startsWith('/automationen')
  const contactLabel = isAutomation ? 'Automation anfragen' : 'Website anfragen'

  const openLeistungen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setIsLeistungenOpen(true)
  }
  const scheduleCloseLeistungen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setIsLeistungenOpen(false), 120)
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 20)
      // Switch from dark to light nav after hero section (~100vh)
      setIsDark(scrollY < window.innerHeight * 0.7)
    }

    // Set initial dark state based on page
    const isHeroPage = pathname === '/' || pathname.startsWith('/automationen')
    setIsDark(isHeroPage && window.scrollY < window.innerHeight * 0.7)

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  const showDark = (pathname === '/' || isAutomation) && isDark && !isScrolled

  return (
    <>
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`neon-home-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border-light'
            : showDark
            ? 'bg-transparent'
            : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border-light'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="group flex items-center gap-1"
              aria-label="NEON BW Webdesign – Startseite"
            >
              <span
                className={`text-[26px] font-black tracking-tight leading-none transition-colors duration-300 ease-out ${
                  showDark
                    ? 'text-off-white group-hover:text-neon'
                    : 'text-text-dark group-hover:text-neon-dim'
                }`}
              >
                NEON
              </span>
              <span
                className={`text-[26px] font-black tracking-tight leading-none text-neon transition-colors duration-300 ease-out ${
                  showDark ? 'group-hover:text-off-white' : 'group-hover:text-text-dark'
                }`}
              >
                .
              </span>
              <div className="flex flex-col ml-1.5">
                <span
                  className={`text-[10px] font-bold uppercase tracking-[0.15em] leading-none transition-colors duration-300 ease-out ${
                    showDark ? 'text-neon/70 group-hover:text-off-white' : 'text-neon-dim group-hover:text-text-dark'
                  }`}
                >
                  Webdesign
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.12em] leading-none mt-0.5 transition-colors duration-300 ease-out ${
                    showDark ? 'text-white/35 group-hover:text-neon/80' : 'text-text-muted/50 group-hover:text-neon-dim'
                  }`}
                >
                  BW
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-8" role="navigation" aria-label="Hauptnavigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    pathname === link.href
                      ? 'text-[#526b10]'
                      : showDark
                      ? 'text-white/70 hover:text-white'
                      : 'text-text-muted hover:text-text-dark'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Leistungen dropdown */}
              <div
                className="relative"
                onMouseEnter={openLeistungen}
                onMouseLeave={scheduleCloseLeistungen}
              >
                <Link
                  href="/#leistungen"
                  className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                    pathname.startsWith('/leistungen')
                      ? 'text-[#526b10]'
                      : showDark
                      ? 'text-white/70 hover:text-white'
                      : 'text-text-muted hover:text-text-dark'
                  }`}
                  aria-haspopup="true"
                  aria-expanded={isLeistungenOpen}
                >
                  Leistungen
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${isLeistungenOpen ? 'rotate-180' : ''}`}
                  />
                </Link>

                <AnimatePresence>
                  {isLeistungenOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute right-0 top-full pt-3 w-64"
                      role="menu"
                    >
                      <div className="bg-white border border-border-light rounded-2xl shadow-lg py-2 overflow-hidden">
                        {leistungenItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsLeistungenOpen(false)}
                            className="block px-5 py-2.5 text-sm font-medium text-text-muted hover:text-text-dark hover:bg-warm-gray transition-colors duration-150"
                            role="menuitem"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/automationen/"
                aria-current={isAutomation ? 'page' : undefined}
                className={`text-sm font-bold transition-colors duration-200 ${
                  showDark ? 'text-neon hover:text-off-white' : 'text-[#526b10] hover:text-text-dark'
                }`}
              >
                Automationen
              </Link>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+4917620170133"
                className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
                  showDark ? 'text-white/70 hover:text-white' : 'text-text-muted hover:text-text-dark'
                }`}
                aria-label="Jetzt anrufen"
              >
                <Phone size={15} />
                +49 176 20170133
              </a>
              <Link
                href="#kontakt"
                className="bg-neon text-text-dark text-sm font-semibold px-5 py-2.5 rounded-full
                           hover:bg-neon-dim transition-all duration-200 cursor-pointer"
              >
                {contactLabel}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`neon-home-menu-toggle lg:hidden p-2 rounded-lg transition-colors duration-200 cursor-pointer ${
                showDark
                  ? 'text-white/70 hover:text-white hover:bg-white/10'
                  : 'text-text-muted hover:text-text-dark hover:bg-warm-gray'
              }`}
              aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="neon-home-menu fixed inset-x-0 top-16 z-40 bg-white border-b border-border-light shadow-lg lg:hidden"
          >
            <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4" aria-label="Mobiles Hauptmenü">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium py-2 border-b border-border-light/50 transition-colors duration-200 ${
                    pathname === link.href ? 'text-[#526b10]' : 'text-text-muted hover:text-text-dark'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Leistungen — collapsible group */}
              <div className="border-b border-border-light/50">
                <button
                  type="button"
                  onClick={() => setIsMobileLeistungenOpen((v) => !v)}
                  className={`w-full flex items-center justify-between text-base font-medium py-2 transition-colors duration-200 ${
                    pathname.startsWith('/leistungen') ? 'text-[#526b10]' : 'text-text-muted hover:text-text-dark'
                  }`}
                  aria-expanded={isMobileLeistungenOpen}
                >
                  Leistungen
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${isMobileLeistungenOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isMobileLeistungenOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pl-3 pb-2 flex flex-col">
                        <Link
                          href="/#leistungen"
                          onClick={() => setIsMenuOpen(false)}
                          className="text-sm font-medium py-2 text-text-muted hover:text-text-dark"
                        >
                          Übersicht
                        </Link>
                        {leistungenItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-sm font-medium py-2 text-text-muted hover:text-text-dark"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/automationen/"
                aria-current={isAutomation ? 'page' : undefined}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-bold py-2 border-b border-border-light/50 text-[#526b10] hover:text-text-dark transition-colors duration-200"
              >
                Automationen
              </Link>

              <a
                href="tel:+4917620170133"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 text-base font-medium py-2 border-b border-border-light/50 text-text-muted hover:text-text-dark transition-colors duration-200"
              >
                <Phone size={17} />
                +49 176 20170133
              </a>
              <Link
                href="#kontakt"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 w-full text-center bg-neon text-text-dark font-semibold px-6 py-3 rounded-full
                           hover:bg-neon-dim transition-all duration-200 cursor-pointer"
              >
                {contactLabel}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
