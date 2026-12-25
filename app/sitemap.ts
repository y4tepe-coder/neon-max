import type { MetadataRoute } from 'next'
import { works } from '@/components/studio/collection'
import { film, origin, projectPhoto } from '@/lib/search'

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, keys: string[] = []) => ({
    url: origin + path,
    ...(keys.length ? { images: keys.map(projectPhoto) } : {}),
  })
  return [
    page('/', ['vo-fassade', 'wp-hof', 'rem-haus']),
    page('/architekturvisualisierung', ['wp-loggia', 'rem-terrasse', 'vo-essen']),
    page('/3d-visualisierung', ['vo-garten', 'vo-essen']),
    page('/westpark', ['wp-hof', 'wp-wohnen']),
    {
      ...page('/westpark/wohnen', ['wp-hof', 'wp-garten', 'wp-wohnen']),
      videos: [
        {
          title: film.name,
          description: film.description,
          thumbnail_loc: film.thumbnailUrl,
          content_loc: film.contentUrl,
          duration: film.seconds,
          publication_date: film.uploadDate,
          requires_subscription: 'no',
        },
      ],
    },
    page('/doppelhaus', ['rem-haus', 'rem-wohnen']),
    page(
      '/galerie',
      works.map(({ key }) => key),
    ),
    page('/webdesign', ['envt-desktop', 'envt-mobil']),
    page('/faq'),
    page('/termin'),
    page('/kontakt'),
  ]
}
