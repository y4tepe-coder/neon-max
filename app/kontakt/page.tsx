import { pageMeta } from '@/lib/search'
import type { Metadata } from 'next'
import ClosingCTA from '@/components/home/ClosingCTA'

const title = 'Kontakt mit Yasin Tepe'
const description =
  'Besprechen Sie Ihr Projekt mit Yasin Tepe. Schreiben Sie eine Nachricht oder buchen Sie ein Telefonat.'
export const metadata: Metadata = pageMeta('/kontakt', title, description, 'villa')

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ thema?: string | string[] }>
}) {
  const { thema } = await searchParams
  const topic = thema === '3d' || thema === 'projekt' || thema === 'webdesign' ? thema : 'kontakt'
  return <ClosingCTA standalone topic={topic} />
}
