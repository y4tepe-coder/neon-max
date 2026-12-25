import type { Projekt } from '@/components/rundgang/typen'

// No media request is made until the viewer explicitly opens the film.
export const filme = {
  villa: { path: '/raum/launch', length: '00:48', label: 'Film zur Villa am Obstgarten' },
  west: { path: '/raeume/westpark', length: '00:24', label: 'Film zum Westpark' },
  doppel: { path: '/raeume/doppelhaus', length: '00:20', label: 'Film zum Doppelhaus im Remstal' },
} satisfies Record<Projekt, { path: string; length: string; label: string }>
