import Hero from '@/components/home/Hero'
import { MarqueeBanner } from '@/components/ui/marquee-banner'
import ServicesOverview from '@/components/home/ServicesOverview'
import ProcessSection from '@/components/home/ProcessSection'
import ZeitSparen from '@/components/home/ZeitSparen'
import FounderSection from '@/components/home/FounderSection'
import ClosingCTA from '@/components/home/ClosingCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBanner />
      <ServicesOverview />
      <ProcessSection />
      <ZeitSparen />
      <FounderSection />
      <ClosingCTA />
    </>
  )
}
