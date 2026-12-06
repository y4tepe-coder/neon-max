'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import { CalendlyBadge as LegacyCalendlyBadge } from '@/components/ui/calendly-badge'
import { PreviewContactBadge } from '@/components/ui/contact-badge'
import { ScrollProgress } from '@/components/ui/scroll-progress'

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isDigitalProfile = pathname.startsWith('/v/')
  const cleanPath = pathname.replace(/\/$/, '') || '/'
  const isNfcProduct = cleanPath === '/nfc-visitenkarte'
  const isAutomation = cleanPath === '/automationen'
  const isMarketing = cleanPath === '/' || isAutomation

  if (isDigitalProfile) {
    return <main>{children}</main>
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        {children}
        {isMarketing && (
        <div id="neon-abschluss" className="px-6 py-14 md:py-20 text-center">
          <p className="text-off-white text-[clamp(2.15rem,6vw,4.75rem)] font-black leading-[1.08] tracking-tight text-balance">
            Gemacht mit <span className="text-neon">Herz</span> im Ländle.
          </p>
        </div>
        )}
      </main>
      <Footer />
      {isMarketing
        ? <PreviewContactBadge label={isAutomation ? 'Automation anfragen' : 'Website anfragen'} />
        : !isNfcProduct && <LegacyCalendlyBadge />}
    </>
  )
}
