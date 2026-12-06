import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import ClosingCTA from '@/components/home/ClosingCTA'
import AutomationExamples from '@/components/automation/AutomationExamples'
import { AnalyseTalk, AutomationProcess, AutomationUseCases } from '@/components/automation/AutomationSections'

export const metadata: Metadata = {
  title: 'Automationen für Selbstständige und kleine Betriebe',
  alternates: { canonical: '/automationen' },
  description: 'Automationen bei NEON BW: Projektablauf, typische Beispiele für Selbstständige und kleine Betriebe und der Analyse-Talk für Ihr Unternehmen.',
}

export default function AutomationenPage() {
  return (
    <>
      <Hero automation />
      <AutomationProcess />
      <AutomationExamples />
      <AutomationUseCases />
      <AnalyseTalk />
      <ClosingCTA automation />
    </>
  )
}
