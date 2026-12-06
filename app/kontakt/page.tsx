import type { Metadata } from 'next'
import ClosingCTA from '@/components/home/ClosingCTA'

export const metadata: Metadata = {
  title: 'Kontakt zu NEON BW',
  description:
    'Schreiben Sie NEON BW zu Ihrer Website oder rufen Sie direkt an.',
  alternates: {
    canonical: '/kontakt',
  },
}

export default function KontaktPage() {
  return (
    <div className="bg-[#0A0A0A] pt-16 md:pt-20" data-nav-theme="dark">
      <ClosingCTA headingLevel={1} />
    </div>
  )
}
