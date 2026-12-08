'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import { ScrollProgress } from '@/components/ui/scroll-progress'

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isDigitalProfile = pathname.startsWith('/v/')

  if (isDigitalProfile) {
    return <main>{children}</main>
  }

  return (
    <>
      <a className="neon-skip" href="#hauptinhalt">Zum Inhalt springen</a>
      <ScrollProgress />
      <Navbar />
      <main id="hauptinhalt" tabIndex={-1} className="focus:outline-none">{children}</main>
      <Footer />
    </>
  )
}
