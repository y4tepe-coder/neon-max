import SearchData from '@/components/studio/SearchData'
import { pageMeta } from '@/lib/search'
import type { Metadata, Viewport } from 'next'
import Projektsicht from '@/components/studio/Projektsicht'
import ClosingCTA from '@/components/home/ClosingCTA'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#171914',
}
const title = 'Westpark · Wohnungsfinder in 3D'
const description =
  'Vergleichen Sie Grundrisse und erkunden Sie 48 Wohnungen direkt im Browser. Der interaktive 3D-Wohnungsfinder von NEON BW am Beispiel Westpark in Tübingen.'
export const metadata: Metadata = pageMeta('/westpark', title, description, 'westpark')

export default function Page() {
  return (
    <>
      <SearchData
        page={['/westpark', 'Westpark – Wohnungsfinder']}
        parent={['/architekturvisualisierung', 'Architekturvisualisierung']}
      />
      <Projektsicht project="west" />
      <ClosingCTA topic="projekt" />
    </>
  )
}
