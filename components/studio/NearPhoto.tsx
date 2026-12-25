'use client'
import { useEffect, useRef, useState, type ComponentProps } from 'react'
import Photo from './Photo'

type Props = ComponentProps<typeof Photo> & { distance?: number }

// Native lazy loading can fetch multiple screens on a fast connection. The parent
// reserves space in CSS so the layout stays stable before the photo is requested.
export default function NearPhoto({ distance = 130, ...props }: Props) {
  const marker = useRef<HTMLSpanElement>(null)
  const [near, show] = useState(false)
  const eager = props.eager === true
  useEffect(() => {
    if (eager || near) return
    const surface = marker.current?.parentElement
    if (!surface || typeof IntersectionObserver === 'undefined') {
      show(true)
      return
    }
    const open = () => show(true)
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) open()
      },
      { rootMargin: distance + 'px 0px' },
    )
    observer.observe(surface)
    window.addEventListener('beforeprint', open, { once: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('beforeprint', open)
    }
  }, [eager, distance, near])

  if (near || eager) return <Photo {...props} loading="eager" />
  return (
    <>
      <span ref={marker} hidden aria-hidden style={{ display: 'none' }} />
      <noscript>
        <Photo {...props} />
      </noscript>
    </>
  )
}
