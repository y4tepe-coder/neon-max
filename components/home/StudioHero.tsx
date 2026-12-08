import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import styles from './StudioHero.module.css'

export default function StudioHero() {
  return (
    <section id="start" data-nav-theme="dark" aria-labelledby="studio-hero-title" className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.content}>
        <a href="#ueber-neon" className={styles.eyebrow}>
          Webdesign aus der Region Stuttgart <ArrowRight size={14} aria-hidden="true" />
        </a>
        <h1 id="studio-hero-title" className={styles.title}>
          <span>Websites für Gründer,</span>{' '}<span>Freelancer und Betriebe</span>
        </h1>
        <p className={styles.summary}>
          Persönlich gestaltet. Sie sehen alles, bevor es online geht.
        </p>
        <Link href="#kontakt-telefon" className={styles.book}>
          Telefonat buchen <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <svg className={styles.rim} aria-hidden="true" focusable="false" viewBox="0 0 1000 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id="neon-horizon" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#dbf2a4" />
            <stop offset=".48" stopColor="#eef2de" />
            <stop offset="1" stopColor="#f8f7f4" />
          </linearGradient>
        </defs>
        <path d="M-10 173 Q500 -157 1010 173 L1010 201 H-10Z" fill="url(#neon-horizon)" />
        <path d="M-10 173 Q500 -157 1010 173" stroke="#dcffa0" strokeWidth="1.5" vectorEffect="non-scaling-stroke" fill="none" />
      </svg>
    </section>
  )
}
