'use client'
import { useRef, useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import s from './Zoom.module.css'
import NearPhoto from './NearPhoto'
import { works } from './collection'

// These coordinates are editorial layout positions, not movement tied to a timer.
// Scrolling stays native. Only the seven layers move and only while on screen.
const pictures = ['vo-essen', 'wp-garten', 'rem-essen', 'wp-loggia', 'rem-haus', 'vo-kueche', 'wp-licht']
export default function Zoom() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const frame = root.current
    if (!frame) return
    let raf = 0,
      near = false
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const layers = Array.from(frame.querySelectorAll<HTMLElement>('[data-layer]'))
    function paint() {
      raf = 0
      if (!frame) return
      const rect = frame.getBoundingClientRect()
      const t = reduced.matches
        ? 0
        : Math.max(0, Math.min(1, -rect.top / Math.max(rect.height - window.innerHeight, 1)))
      const eased = t * t * (3 - 2 * t)
      layers.forEach((layer, i) => {
        layer.style.transform = 'scale(' + (1 + eased * [2.8, 3.27, 2.95, 3.8, 3.2, 3.6, 2.19][i]) + ')'
      })
      frame.style.setProperty(
        '--appear',
        String(reduced.matches ? 1 : Math.max(0, Math.min(1, (eased - 0.68) / 0.29))),
      )
    }
    const request = () => {
      if (near && !raf) raf = requestAnimationFrame(paint)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting
        request()
      },
      { rootMargin: '80px' },
    )
    observer.observe(frame)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    reduced.addEventListener('change', request)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      reduced.removeEventListener('change', request)
    }
  }, [])
  return (
    <section className={s.frame} ref={root} aria-label="Architekturgalerie">
      <div className={s.stage}>
        <div className={s.layers} aria-hidden="true">
          {pictures.map((key, i) => (
            <div key={key} className={s.layer} data-layer={i}>
              <NearPhoto
                distance={320}
                name={key}
                alt=""
                sizes={i === 6 ? '(max-aspect-ratio: 5/4) 170vh, 100vw' : '(max-width: 720px) 50vw, 32vw'}
              />
            </div>
          ))}
        </div>
        <div className={s.bottom}>
          <div>
            <p>3D-Renderings</p>
            <h2>Architektur in Bildern.</h2>
          </div>
          <a href="/galerie">
            Alle {works.length} Bilder <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
