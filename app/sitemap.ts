import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://neon-bw.de'

  return [
    { url: baseUrl,                       lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/automationen`,     lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/faq`,              lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/termin`,            lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/kontakt`,           lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.5 },
  ]
}
