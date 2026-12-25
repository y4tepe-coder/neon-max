import type { Metadata } from 'next'
import './fonts.css'
import './globals.css'
import SiteChrome from '@/components/layout/SiteChrome'

const brand = 'NEON BW'
const homeTitle = 'Architekturvisualisierung & Webdesign bei Stuttgart | NEON BW'
const homeDescription =
  'Yasin Tepe gestaltet Architekturvisualisierungen, interaktive Wohnungsfinder und Websites für Unternehmen in der Region Stuttgart.'
export const metadata: Metadata = {
  metadataBase: new URL('https://neon-bw.de'),
  title: { default: homeTitle, template: '%s | NEON BW' },
  description: homeDescription,
  authors: [{ name: brand }],
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: './',
    siteName: brand,
    images: [{ url: '/icon-512.png', width: 512, height: 512, alt: brand }],
  },
  twitter: { card: 'summary' },
  robots:
    process.env.NEXT_PUBLIC_NEON_PREVIEW === '1'
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-video-preview': -1 },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://neon-bw.de/#website',
      name: brand,
      alternateName: 'NEON.BW',
      url: 'https://neon-bw.de',
      inLanguage: 'de-DE',
      publisher: { '@id': 'https://neon-bw.de/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://neon-bw.de/#organization',
      name: brand,
      url: 'https://neon-bw.de/',
      description: homeDescription,
      logo: 'https://neon-bw.de/icon-512.png',
      founder: { '@type': 'Person', name: 'Yasin Tepe' },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Leinfelden-Echterdingen',
        addressRegion: 'Baden-Württemberg',
        postalCode: '70771',
        addressCountry: 'DE',
      },
      areaServed: ['Region Stuttgart', 'Baden-Württemberg', 'Deutschland'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Projektanfragen',
        url: 'https://neon-bw.de/kontakt',
        availableLanguage: 'de',
      },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link
          rel="preload"
          href="/fonts/13971731025ec697-s.p.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
