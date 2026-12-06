import type { Metadata } from 'next'
import './fonts.css'
import './globals.css'
import SiteChrome from '@/components/layout/SiteChrome'

const brand = 'NEON BW Webdesign & Automation'
const homeTitle = 'Webdesign für Selbstständige in der Region Stuttgart | NEON BW'
const homeDescription = 'NEON BW aus Leinfelden-Echterdingen gestaltet Websites für Freelancer, Gründer, Selbstständige, Handwerk und kleine Betriebe.'
export const metadata: Metadata = {
  metadataBase: new URL('https://neon-bw.de'),
  title: { default: homeTitle, template: '%s | NEON BW' },
  description: homeDescription,
  authors: [{ name: brand }],
  alternates: { canonical: '/' },
  openGraph: {
    title: homeTitle, description: homeDescription, type: 'website',
    locale: 'de_DE', url: 'https://neon-bw.de', siteName: brand,
    images: [{ url: '/icon-512.png', width: 512, height: 512, alt: brand }],
  },
  twitter: { card: 'summary_large_image', title: homeTitle, description: homeDescription, images: ['/icon-512.png'] },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite', '@id': 'https://neon-bw.de/#website',
      name: brand, alternateName: 'NEON BW', url: 'https://neon-bw.de',
      inLanguage: 'de-DE', publisher: { '@id': 'https://neon-bw.de/#organization' },
    },
    {
      '@type': 'Organization', '@id': 'https://neon-bw.de/#organization',
      name: brand, url: 'https://neon-bw.de', description: homeDescription,
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        <link rel="preload" href="/fonts/13971731025ec697-s.p.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/46bdd75a3ff56824-s.p.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://assets.calendly.com/assets/external/widget.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
