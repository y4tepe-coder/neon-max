import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import ClosingCTA from '@/components/home/ClosingCTA'
import AutomationConcept from '@/components/automation/AutomationConcept'

export const metadata: Metadata = {
  title: 'Automationen für Selbstständige und kleine Betriebe',
  alternates: { canonical: '/automationen' },
  description: 'Weniger Routine bei Anfragen, Terminen und Anrufen. Schreiben Sie mir, was Zeit kostet, und wir schauen gemeinsam, was möglich ist.',
}

export default function AutomationenPage() {
  return (
    <>
      <Hero automation />
      <AutomationConcept />
      <ClosingCTA automation />
    </>
  )
}
