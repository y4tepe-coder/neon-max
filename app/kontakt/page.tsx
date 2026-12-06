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
  return <div className="pt-16"><h1 className="sr-only">Kontakt zu NEON BW</h1><ClosingCTA /></div>
}
