import type { Projekt } from '@/components/rundgang/typen'
import { katalog } from './projekte'
import type sources from './ansichten.json'

export const filters = [
  ['', 'Alle'],
  ['villa', 'Villa'],
  ['west', 'Westpark'],
  ['doppel', 'Doppelhaus'],
] as const
export const validFilter = (name?: string | null) => filters.find(([key]) => key === name)?.[0] ?? ''

type Motiv = [key: keyof typeof sources, project: Projekt, type: string, detail: string]
const bilder: Motiv[] = [
  ['rem-terrasse', 'doppel', 'Terrasse', 'Sitzgruppe unter der Pergola und Blick in den Wohnraum von Haus A'],
  ['wp-hof', 'west', 'Außenansicht', 'Drei Klinkerhäuser um einen gemeinsamen Garten'],
  ['vo-garten', 'villa', 'Gartenseite', 'Blick von der Obstwiese auf die beiden Wohnebenen'],
  ['wp-kueche', 'west', 'Küche', 'Eichenfronten und runder Esstisch in Wohnung A.05'],
  ['rem-haus', 'doppel', 'Gartenseite', 'Zwei Giebel mit Holzfassade und eigenen Terrassen bei Abendlicht'],
  ['vo-wohnen', 'villa', 'Wohnbereich', 'Vom Sofa aus fällt der Blick durch die Glasfront in den Garten'],
  [
    'wp-b16-schlafen',
    'west',
    'Schlafzimmer',
    'Wohnung B.16 mit Eichenpaneel, Schiebetürenschrank und bodentiefem Fenster',
  ],
  ['wp-garten', 'west', 'Garten', 'Ein Sitzplatz zwischen Gräsern und alten Bäumen im Innenhof'],
  ['rem-wohnen', 'doppel', 'Wohnbereich', 'Offener Wohnraum in Haus A mit Blick auf die Terrasse'],
  ['wp-logenlicht', 'west', 'Loggia', 'Blick von der Loggia in die beleuchtete Wohnung A.05'],
  ['vo-essen', 'villa', 'Esszimmer', 'Morgenlicht am Esstisch vor dem Eckfenster'],
  ['rem-strasse', 'doppel', 'Straßenseite', 'Zwei Hauseingänge mit Carports und bepflanzten Vorgärten'],
  ['wp-wohnen', 'west', 'Wohnbereich', 'Von der Sofaecke in Wohnung A.05 bis auf die Loggia'],
  ['wp-blick', 'west', 'Ausblick', 'Von der Loggia der Wohnung A.05 über den Garten'],
  ['rem-schlafen', 'doppel', 'Schlafzimmer', 'Elternschlafzimmer mit Zugang zum Balkon und eigenem Bad'],
  ['vo-kueche', 'villa', 'Küche', 'Von der Kücheninsel über den offenen Essbereich bis zum Garten'],
  [
    'wp-b16-buero',
    'west',
    'Arbeitszimmer',
    'Das separate Arbeitszimmer von B.16 mit Fenster zur Seitenfassade',
  ],
  ['wp-loggia', 'west', 'Fassade', 'Loggia mit Balkonmöbeln und Blick in den Wohnbereich'],
  ['rem-essen', 'doppel', 'Garten', 'Abendlicht am Essplatz unter der Pergola'],
  ['wp-licht', 'west', 'Abendlicht', 'Das Quartier bei Sonnenuntergang'],
]
// Only link a still to the room it actually depicts. Exterior views lead to the project.
const viewpoints: Partial<Record<Motiv[0], string>> = {
  'rem-terrasse': '/doppelhaus?haus=A&raum=terrasse',
  'rem-essen': '/doppelhaus?haus=A&raum=terrasse',
  'rem-wohnen': '/doppelhaus?haus=A&raum=wohnen',
  'rem-schlafen': '/doppelhaus?haus=A&raum=schlafen',
  'wp-kueche': '/westpark?wohnung=A.05&raum=kueche',
  'wp-wohnen': '/westpark?wohnung=A.05&raum=wohnbereich',
  'wp-logenlicht': '/westpark?wohnung=A.05&raum=loggia',
  'wp-b16-schlafen': '/westpark?wohnung=B.16&raum=schlafen',
  'wp-b16-buero': '/westpark?wohnung=B.16&raum=arbeiten',
}
export const works = bilder.map(([key, project, type, detail]) => ({
  key,
  project,
  type,
  detail,
  title: katalog[project].title,
  room: !!viewpoints[key],
  link: viewpoints[key] ?? katalog[project].link,
}))

export function selection(project: string | undefined | null, image: string | undefined | null) {
  const work = works.find((w) => w.key === image)
  const filter = validFilter(project)
  return { filter: work && work.project !== filter ? '' : filter, key: work?.key ?? '' }
}
