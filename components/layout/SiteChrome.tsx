'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import { PreviewContactBadge } from '@/components/ui/contact-badge'
import { ScrollProgress } from '@/components/ui/scroll-progress'

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isDigitalProfile = pathname.startsWith('/v/')
  const cleanPath = pathname.replace(/\/$/, '') || '/'
  const isAutomation = cleanPath === '/automationen'
  const isMarketing = cleanPath === '/' || isAutomation

  if (isDigitalProfile) {
    return <main>{children}</main>
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>{children}</main>
      <Footer />
      {isMarketing ? <PreviewContactBadge label={isAutomation ? 'Analyse-Talk anfragen' : 'Gespräch anfragen'} /> : null}
    </>
  )
}
