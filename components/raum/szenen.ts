import type { MouseEvent } from 'react'
import { morgenlicht, villa } from '@/lib/bereiche'

const esszimmer = (minute: string) =>
  '/villa#haus-P09~licht=' + minute + '&eb=EG&blick=9.9,-1.05,2.1991,-0.075,53,0,1.407,4.15&werk=sonne'

export const szenen = {
  aussen: { label: 'Außenansicht', href: villa, image: 'garten', alt: 'Garten und Terrasse der Villa von oben' },
  raum: { label: 'Rundgang', href: '/villa#haus-P07~licht=' + morgenlicht, image: 'wohnen', alt: 'Wohnzimmer mit Blick zur Küche und zum Garten' },
  plan: { label: 'Grundriss', href: '/villa#grundriss-EG~flaeche=P07,P09&licht=' + morgenlicht, image: 'aufsicht', alt: 'Wohn- und Essbereich mit den Flächen 26,10 und 17,24 Quadratmeter' },
  sonne: { label: 'Morgenlicht', href: esszimmer(morgenlicht), image: 'tisch-morgen', alt: 'Morgenlicht am Esstisch um 08:30 Uhr' },
  abend: { label: 'Abendlicht', href: esszimmer('9.21.1235'), image: 'tisch-abend', alt: 'Derselbe Blick bei einbrechender Dämmerung um 20:35 Uhr' },
} as const
export type Ansicht = keyof typeof szenen
export type OpenView = { key: Ansicht; href: string }
export type Start = (key: Ansicht, event: MouseEvent<HTMLAnchorElement>) => void
