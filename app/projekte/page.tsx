import { pageMeta } from '@/lib/search'
import ClosingCTA from '@/components/home/ClosingCTA'
import ProjectIndex from '@/components/studio/ProjectIndex'
import SearchData from '@/components/studio/SearchData'

export const metadata = pageMeta(
  '/projekte',
  'Projekte aus 3D-Visualisierung und Webdesign',
  'Entdecken Sie 3D-Rundgänge, Filme und Bilder der Villa am Obstgarten, des Westparks und des Doppelhauses im Remstal sowie die Website der EnVT Energieberatung.',
  'galerie',
)

export default function Projekte() {
  return (
    <>
      <SearchData page={['/projekte', 'Projekte']} />
      <ProjectIndex />
      <ClosingCTA />
    </>
  )
}
