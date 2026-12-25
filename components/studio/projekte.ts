import type { Projekt } from '@/components/rundgang/typen'

export type ProjektInfo = {
  title: string
  link: string
  number: string
  category: string
  caption: string
  lead: string
  hero: string
  alt: string
  context: string
  heading: string
  body: string
  still: string
  stillAlt: string
  feature: string
  featureAlt: string
  subhead: string
  subline: string
  next: Projekt
}

export const katalog: Record<Projekt, ProjektInfo> = {
  villa: {
    title: 'Villa am Obstgarten',
    link: '/3d-visualisierung',
    number: '01',
    category: 'Einfamilienhaus',
    caption: 'Begehbares 3D-Modell',
    lead: 'Vom Bauplan zum begehbaren Haus. Gehen Sie vom Wohnzimmer in den Garten und sehen Sie, wie sich das Licht verändert.',
    hero: 'vo-garten',
    alt: 'Gartenfassade der Villa mit großen Glasflächen im Morgenlicht',
    context: 'Einfamilienhaus · 3D-Visualisierung',
    heading: 'Ein anderer Blick auf den Grundriss.',
    body: 'Wie wirkt der Wohnbereich, wenn zwei Wände wegfallen? Im Modell sehen Sie, was sich zwischen Küche, Essplatz und Garten verändert. Mit der Sonnenansicht prüfen Sie den Lichteinfall zu verschiedenen Uhrzeiten.',
    still: 'vo-wohnen',
    stillAlt: 'Offener Wohnraum mit Lesesessel und Blick ins Esszimmer',
    feature: 'vo-essen',
    featureAlt: 'Tisch am Fenster mit Lichteinfall am Morgen',
    subhead: 'Vom Plan ins Haus.',
    subline: 'Der kurze Projektfilm führt vom ersten Entwurf bis in die eingerichteten Räume.',
    next: 'west',
  },
  west: {
    title: 'Westpark',
    link: '/westpark',
    number: '02',
    category: 'Wohnquartier',
    caption: '3 Häuser · 48 Wohnungen',
    lead: 'Drei Häuser am Garten. Wählen Sie eine der 48 Wohnungen direkt am Gebäude und treten Sie ein.',
    hero: 'wp-hof',
    alt: 'Drei Wohnhäuser aus Klinker mit begrünten Dächern und einem gemeinsamen Garten',
    context: 'Tübingen',
    heading: 'Welche Wohnung passt?',
    body: 'Zwei Zimmer mit Loggia oder vier mit Blick in den Garten? Im Wohnungsfinder filtern Sie nach Haus, Etage und Zimmerzahl. Vergleichen Sie zwei Grundrisse, wechseln Sie in die Wohnung und erkunden Sie danach die Tiefgarage.',
    still: 'wp-wohnen',
    stillAlt: 'Wohnung A.05 mit Loggia, Esstisch und Blick in den begrünten Innenhof',
    feature: 'wp-licht',
    featureAlt: 'Abendlicht auf den Klinkerfassaden und den Bäumen im Westpark',
    subhead: 'Wohnen im Grünen.',
    subline: 'In 24 Sekunden vom Garten durch die Wohnung A.05 bis auf die Loggia. Mit Musik.',
    next: 'doppel',
  },
  doppel: {
    title: 'Doppelhaus im Remstal',
    link: '/doppelhaus',
    number: '03',
    category: 'Doppelhaus',
    caption: 'Zwei Haushälften · je 155 m²',
    lead: 'Betreten Sie eine der beiden Haushälften. Entdecken Sie fünf Zimmer auf zwei Etagen und den eigenen Garten.',
    hero: 'rem-haus',
    alt: 'Zwei Giebel mit Holzfassade, offenen Terrassen und getrennten Gärten bei Abendlicht',
    context: 'Remstal',
    heading: 'Zwei Gärten, zwei Eingänge.',
    body: 'Die versetzten Haushälften haben je eine geschützte Terrasse. Oben öffnet sich das Elternschlafzimmer bis zum Giebel. Von dort gelangen Sie direkt ins eigene Bad und auf den Balkon.',
    still: 'rem-wohnen',
    stillAlt: 'Die offene Küche schließt an den Wohnraum und die Terrasse an',
    feature: 'rem-terrasse',
    featureAlt: 'Überdachter Essplatz vor dem Wohnzimmer mit Zugang zum Garten',
    subhead: 'Ein Abend im Remstal.',
    subline:
      'Der Film zeigt beide Haushälften von außen und führt durch Haus A bis auf die Terrasse unter der Pergola.',
    next: 'villa',
  },
}
export const reihenfolge: Projekt[] = ['villa', 'west', 'doppel']
