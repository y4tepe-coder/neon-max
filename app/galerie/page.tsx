import { works, validFilter } from '@/components/studio/collection'
import SearchData from '@/components/studio/SearchData'
import { origin, pageMeta, projectPhoto } from '@/lib/search'
import type { Metadata } from 'next'
import Gallery from './Gallery'

const title = '3D-Renderings von Häusern und Innenräumen'
const description =
  '3D-Renderings der Villa am Obstgarten, des Wohnquartiers Westpark und eines Doppelhauses im Remstal. Entdecken Sie die Entwürfe im Detail.'
export const metadata: Metadata = pageMeta('/galerie', title, description, 'galerie')

type Suche = Promise<Record<string, string | string[] | undefined>>
export default async function Page({ searchParams }: { searchParams: Suche }) {
  const { projekt, bild } = await searchParams
  return (
    <>
      <SearchData
        page={['/galerie', 'Architekturgalerie']}
        main={{
          '@type': 'ImageGallery',
          name: title,
          url: origin + '/galerie',
          description,
          image: works
            .filter(
              (item) => typeof projekt !== 'string' || !validFilter(projekt) || item.project === projekt,
            )
            .map((item) => ({
              '@type': 'ImageObject',
              name: item.title + ' – ' + item.type,
              contentUrl: projectPhoto(item.key),
              caption: item.detail,
            })),
        }}
      />
      <Gallery
        project={typeof projekt === 'string' ? projekt : undefined}
        image={typeof bild === 'string' ? bild : undefined}
      />
    </>
  )
}
