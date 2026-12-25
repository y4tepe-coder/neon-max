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
const title = 'Doppelhaus im Remstal · 3D-Rundgang'
const description =
  'Zwei versetzte Haushälften mit Garten, Terrasse und Balkon. Erleben Sie beide Grundrisse auf zwei Etagen im Browser.'
export const metadata: Metadata = pageMeta('/doppelhaus', title, description, 'remstal')

export default function Page() {
  return (
    <>
      <SearchData
        page={['/doppelhaus', 'Doppelhaus im Remstal']}
        parent={['/architekturvisualisierung', 'Architekturvisualisierung']}
      />
      <Projektsicht project="doppel" />
      <ClosingCTA topic="3d" />
    </>
  )
}
