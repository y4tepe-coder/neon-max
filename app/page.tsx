import StudioHero from '@/components/home/StudioHero'
import ServicesOverview from '@/components/home/ServicesOverview'
import ProcessSection from '@/components/home/ProcessSection'
import ZeitSparen from '@/components/home/ZeitSparen'
import FounderSection from '@/components/home/FounderSection'
import ClosingCTA from '@/components/home/ClosingCTA'

export default function HomePage() {
  return (
    <>
      <StudioHero />
      <ZeitSparen />
      <FounderSection />
      <ServicesOverview />
      <ProcessSection />
      <ClosingCTA compact />
    </>
  )
}
