import type { Projekt } from '@/components/rundgang/typen'
import frames from './ansichten.json'
import Photo from './Photo'

const covers = {
  west: { full: 'wp-hof', tall: 'wp-portrait' },
  doppel: { full: 'rem-haus', tall: 'rem-portrait' },
  villa: { full: 'vo-garten', tall: 'vo-mobil' },
  terrace: { full: 'vo-fassade', tall: 'vo-einstieg' },
  living: { full: 'rem-wohnen', tall: 'rem-einstieg' },
} as const

type Name = (typeof covers)[keyof typeof covers]['full' | 'tall']

function sources(key: Name, format: 'webp' | 'avif') {
  return Object.entries(frames[key].sources)
    .map(([width, suffix]) => '/atelier/' + key + '-' + suffix + '.' + format + ' ' + width + 'w')
    .join(', ')
}

type Props = {
  project: Projekt | 'terrace' | 'living'
  alt: string
  sizes?: string
  low?: boolean
  reel?: boolean
}

// The browser requests one pre-sized image. All project views use local assets.
export default function Cover({
  project,
  alt,
  sizes = '(max-width:760px) 140vw, (max-aspect-ratio:3/2) 132vh, 100vw',
  low,
  reel,
}: Props) {
  const { tall, full } = covers[project]
  const phone = reel
    ? '(max-aspect-ratio: 3/4)'
    : project === 'villa'
      ? '(max-aspect-ratio:4/5)'
      : '(max-aspect-ratio:2/3) and (max-width:760px)'
  const portrait = reel
    ? '100vw'
    : project === 'villa'
      ? '(max-aspect-ratio:3/5) 68vh, 100vw'
      : '(max-aspect-ratio:3/5) 60vh, 100vw'
  return (
    <>
      {!low && (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          media={phone}
          imageSrcSet={sources(tall, 'avif')}
          imageSizes={portrait}
          fetchPriority="high"
        />
      )}
      {!low && (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          media={'not all and ' + phone}
          imageSrcSet={sources(full, 'avif')}
          imageSizes={sizes}
          fetchPriority="high"
        />
      )}
      <picture>
        <source type="image/avif" media={phone} srcSet={sources(tall, 'avif')} sizes={portrait} />
        <source type="image/webp" media={phone} srcSet={sources(tall, 'webp')} sizes={portrait} />
        <source type="image/avif" srcSet={sources(full, 'avif')} sizes={sizes} />
        <Photo name={full} eager alt={alt} sizes={sizes} fetchPriority={low ? 'low' : 'high'} />
      </picture>
    </>
  )
}
