import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import ClosingCTA from '@/components/home/ClosingCTA'
import AutomationExamples from '@/components/automation/AutomationExamples'

export const metadata: Metadata = {
  title: 'Automationen für Ihren Betrieb',
  alternates: { canonical: '/automationen' },
  description: 'NEON BW unterstützt kleine Unternehmen und Selbstständige bei wiederkehrenden Anfragen, der Terminorganisation und der Annahme von Anrufen.',
}

export default function AutomationenPage() {
  return (
    <>
      <Hero automation />
      <AutomationExamples />
      <ClosingCTA automation />
    </>
  )
}
