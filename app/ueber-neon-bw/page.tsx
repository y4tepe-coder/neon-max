import { pageMeta, origin } from '@/lib/search'
import SearchData from '@/components/studio/SearchData'
import ClosingCTA from '@/components/home/ClosingCTA'
import FounderSection from '@/components/home/FounderSection'

export const metadata = pageMeta(
  '/ueber-neon-bw',
  'Über das Studio bei Stuttgart',
  'Yasin Tepe entwickelt in Leinfelden-Echterdingen Architekturvisualisierungen, begehbare Modelle und Websites. Lernen Sie den Gründer von NEON BW kennen.',
  'villa',
)

export default function Ueber() {
  return (
    <>
      <SearchData
        page={['/ueber-neon-bw', 'Über NEON BW']}
        main={{
          '@type': 'AboutPage',
          url: origin + '/ueber-neon-bw',
          about: { '@type': 'Person', name: 'Yasin Tepe', worksFor: { '@id': origin + '/#organization' } },
        }}
      />
      <FounderSection />
      <ClosingCTA />
    </>
  )
}
