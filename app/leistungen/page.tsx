import { pageMeta } from '@/lib/search'
import { Services } from '@/components/studio/Sections'
import ServicePrice from '@/components/studio/ServicePrice'
import ClosingCTA from '@/components/home/ClosingCTA'
import SearchData from '@/components/studio/SearchData'

export const metadata = pageMeta(
  '/leistungen',
  'Leistungen und Preise für 3D-Visualisierung und Webdesign',
  '3D-Visualisierung und Webdesign bei NEON BW. Vergleichen Sie Leistungen, sehen Sie Beispiele und finden Sie den Einstiegspreis für Ihr Projekt.',
  'architektur',
)

export default function Leistungen() {
  return (
    <>
      <SearchData page={['/leistungen', 'Leistungen']} />
      <Services standalone />
      <ServicePrice />
      <ClosingCTA />
    </>
  )
}
