'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import Cover from './Cover'
import s from './Hero.module.css'

const views = [
  ['terrace', 'Villa am Obstgarten'],
  ['west', 'Westpark'],
  ['living', 'Doppelhaus im Remstal'],
] as const

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const [image, setImage] = useState(0)
  const [loaded, load] = useState(1)
  const [playing, play] = useState(false)
  useEffect(() => {
    const el = stage.current
    const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection
    if (
      !el ||
      !window.IntersectionObserver ||
      network?.saveData ||
      /2g|3g/.test(network?.effectiveType || '')
    )
      return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const sync = () => play(visible && !document.hidden && !reduced.matches)
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio > 0.35
        sync()
      },
      { threshold: [0, 0.35, 0.5] },
    )
    observer.observe(el)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  useEffect(() => {
    if (!playing) return
    const next = (image + 1) % views.length
    let cancelled = false
    // Prepare just one frame ahead and retain the last good one on a slow connection.
    const warm = window.setTimeout(() => load((n) => Math.max(n, next + 1)), 3950)
    const swap = window.setTimeout(async () => {
      const img = stage.current?.querySelectorAll('img')[next]
      if (!img) return
      try {
        await img.decode()
        if (!cancelled) setImage(next)
      } catch {
        if (!cancelled) play(false)
      }
    }, 6600)
    return () => {
      cancelled = true
      clearTimeout(warm)
      clearTimeout(swap)
    }
  }, [image, playing])
  useEffect(() => {
    // Support old links to the villa and the standalone webdesign sections.
    const follow = () => {
      const h = location.hash
      if (/^#(entstehung|weitergeben|entdecken|besichtigung)$/.test(h))
        location.replace('/3d-visualisierung' + h)
      if (/^#(grundriss|vergleich)$/.test(h)) location.replace('/3d-visualisierung#villa')
      if (h === '#projekt') location.replace('/#projekte')
      if (h === '#automationen-kurz') location.replace('/#leistungen')
      if (/^#(websites|neuer-auftritt|kontaktwege|inhalte|ablauf|fuer-wen)$/.test(h))
        location.replace('/webdesign' + h)
    }
    follow()
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [])
  return (
    <section id="start" data-nav-theme="dark" className={s.hero} aria-labelledby="angebot">
      <div ref={stage} className={s.stage} aria-hidden="true" data-running={playing}>
        {views.slice(0, loaded).map(([project], i) => (
          <div key={project} className={s.frame} data-current={i === image}>
            <Cover project={project} reel low={i !== 0} sizes="(max-aspect-ratio: 6/5) 106vh, 100vw" alt="" />
          </div>
        ))}
        <div className={s.legend}>
          <span className={s.index}>
            0{image + 1}
            <i />
            03
          </span>
          <span className={s.subject} key={image}>
            {views[image][1]}
          </span>
          <div className={s.meter}>
            {views.map(([project], i) => (
              <i key={project} data-current={image === i} />
            ))}
          </div>
        </div>
      </div>
      <div className={s.inner}>
        <h1 id="angebot">
          3D-Visualisierung
          <br />
          &amp; Webdesign<span>.</span>
        </h1>
        <p>Ich mache Immobilien vor dem Bau begehbar und gestalte Websites für Unternehmen.</p>
        <ArrowDown className={s.arrow} strokeWidth={1.25} aria-hidden />
      </div>
    </section>
  )
}
