/* eslint-disable @next/next/no-img-element */
import type { ImgHTMLAttributes } from 'react'
import frames from './ansichten.json'

// Local, pre-encoded sources keep the first visit independent of any image server.
type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  name: string
  alt: string
  eager?: boolean
  optimized?: boolean
}
export default function Photo({
  name,
  alt,
  eager = false,
  optimized = false,
  sizes = '100vw',
  ...props
}: Props) {
  const single = name.startsWith('raum/')
  const record = frames[name as keyof typeof frames]
  const fallback = record ? Object.values(record.sources).at(-1) : 1920
  const source = single ? '/' + name + '.webp' : '/atelier/' + name + '-' + fallback + '.webp'
  const srcSet = record
    ? Object.entries(record.sources)
        .map(([w, v]) => '/atelier/' + name + '-' + v + '.webp ' + w + 'w')
        .join(', ')
    : undefined
  const img = (
    <img
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      width={record?.width}
      height={record?.height}
      alt={alt}
      sizes={single ? undefined : sizes}
      srcSet={srcSet}
      src={source}
      {...props}
    />
  )
  if (!optimized || !srcSet || !record || !('avif' in record)) return img
  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/avif" srcSet={srcSet.replaceAll('.webp ', '.avif ')} sizes={sizes} />
      {img}
    </picture>
  )
}
