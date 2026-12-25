import type { Metadata } from 'next'

export const origin = 'https://neon-bw.de'
export const studio = { '@id': origin + '/#organization' }
export const film = {
  name: 'Westpark – Wohnen im Grünen',
  description:
    'Eine Kamerafahrt durch das Wohnquartier Westpark in Tübingen. Vom Garten geht es in die Wohnung A.05 und auf die Loggia mit Blick in den Innenhof.',
  contentUrl: origin + '/raeume/westpark.mp4',
  thumbnailUrl: origin + '/atelier/wp-hof-1920.webp',
  uploadDate: '2026-12-25T22:48:34Z',
  seconds: 24,
}

export const projectPhoto = (key: string) => origin + '/atelier/' + key + '-1920.webp'

export function pageMeta(path: string, title: string, description: string, image = 'villa'): Metadata {
  const images = [{ url: '/teilen/' + image + '.jpg', width: 1200, height: 630, alt: title }]
  const fullTitle = title + ' | NEON BW'
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      images,
      type: 'website',
      locale: 'de_DE',
      siteName: 'NEON BW',
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  }
}
