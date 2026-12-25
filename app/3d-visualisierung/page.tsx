import SearchData from '@/components/studio/SearchData'
import { pageMeta } from '@/lib/search'
import type { Metadata, Viewport } from 'next'
import Projektsicht from '@/components/studio/Projektsicht'
import ClosingCTA from '@/components/home/ClosingCTA'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }
const title = 'Interaktive 3D-Visualisierung für Immobilien'
const description =
  'Ich erstelle aus Ihren Bauplänen einen begehbaren 3D-Rundgang. Probieren Sie Grundriss, Außenansicht und Sonnenstand an der Villa am Obstgarten aus.'
export const metadata: Metadata = pageMeta('/3d-visualisierung', title, description, 'villa')

export default function HomePage() {
  return (
    <>
      <SearchData
        page={['/3d-visualisierung', title]}
        service="Virtueller 3D-Rundgang"
        description={description}
      />
      <Projektsicht project="villa" />
      <ClosingCTA topic="3d" />
    </>
  )
}
