import { pageMeta } from '@/lib/search'
import type { Metadata, Viewport } from 'next'
import Hero from '@/components/studio/Hero'
import { Projects, Services } from '@/components/studio/Sections'
import Zoom from '@/components/studio/Zoom'
import WebFeature from '@/components/studio/WebFeature'
import FounderSection from '@/components/home/FounderSection'
import ClosingCTA from '@/components/home/ClosingCTA'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#111310',
}
const title = 'Architekturvisualisierung & Webdesign bei Stuttgart'
const description =
  '3D-Renderings, virtuelle Rundgänge und Webdesign aus Leinfelden-Echterdingen bei Stuttgart. Erkunden Sie Häuser und Wohnungen direkt im Browser.'
export const metadata: Metadata = pageMeta('/', title, description, 'villa')

const offer = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Leistungen von NEON BW',
  itemListElement: [
    ['Architekturvisualisierung', '/architekturvisualisierung'],
    ['Projektwebsites mit Wohnungsfinder', '/westpark/wohnen'],
    ['Architekturfilme', '/westpark/wohnen#film'],
    ['Virtuelle Rundgänge und 360°-Touren', '/3d-visualisierung'],
    ['Webdesign', '/webdesign'],
  ].map(([name, url]) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      provider: { '@id': 'https://neon-bw.de/#organization' },
      name,
      url: 'https://neon-bw.de' + url,
    },
  })),
}
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offer) }} />
      <Hero />
      <Projects />
      <Services />
      <WebFeature />
      <Zoom />
      <FounderSection home />
      <ClosingCTA topic="kontakt" />
    </>
  )
}
