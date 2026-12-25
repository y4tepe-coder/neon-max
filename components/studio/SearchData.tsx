import { origin, studio } from '@/lib/search'

type Link = [path: string, name: string]
type Props = {
  page: Link
  parent?: Link
  service?: string
  description?: string
  main?: Record<string, unknown>
}

export default function SearchData({ page, parent, service, description, main }: Props) {
  const path: Link[] = [['/', 'NEON BW']]
  if (parent) path.push(parent)
  path.push(page)
  const url = origin + page[0]
  const trail = {
    '@type': 'BreadcrumbList',
    '@id': url + '#pfad',
    itemListElement: path.map(([href, name], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: origin + href,
    })),
  }
  const subject = service
    ? {
        '@type': 'Service',
        name: page[1],
        serviceType: service,
        provider: studio,
        url,
        description,
        areaServed: ['Region Stuttgart', 'Baden-Württemberg', 'Deutschland'],
      }
    : main
  const data = { '@context': 'https://schema.org', '@graph': subject ? [trail, subject] : [trail] }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
