'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { ContainerScroll } from '@/components/ui/container-scroll-animation'

const project = {
  name: 'EnVT Energieberatung',
  category: 'Energieberatung',
  description:
    'Besucher können ihren Energiebedarf berechnen und direkt einen Termin buchen.',
  tags: ['Website', 'Terminbuchung', 'Energierechner'],
  href: 'https://lavender-oryx-218223.hostingersite.com',
} as const

export default function PortfolioSection() {
  return (
    <section id="projekte" className="neon-home-portfolio bg-warm-gray py-24 md:py-32" aria-labelledby="portfolio-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="neon-portfolio-preview">
          <ContainerScroll
            titleComponent={
              <div className="neon-portfolio-title text-left max-w-3xl mx-auto">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-neon-dim mb-4">
                  Live-Projekt
                </span>
                <h2
                  id="portfolio-heading"
                  className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-text-dark leading-tight mb-5"
                >
                  EnVT Energieberatung
                </h2>
                <p className="text-text-muted text-base md:text-lg leading-relaxed">
                  Website für eine Energieberatung.
                </p>
              </div>
            }
          >
            {/* Browser-Chrome */}
            <div className="flex items-center gap-2 px-2.5 md:px-4 py-1.5 md:py-3 bg-zinc-800 border-b border-zinc-700">
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-yellow-500/70" />
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-green-500/70" />
              <div className="ml-2 md:ml-3 flex-1 h-5 md:h-6 rounded bg-zinc-700/60 flex items-center px-2 md:px-3 min-w-0">
                <span className="text-[9px] md:text-xs text-zinc-300 font-mono tracking-wide truncate">
                  {project.name} · Live-Projekt
                </span>
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live-Projekt öffnen: ${project.name}`}
                className="neon-project-chrome-action inline-flex items-center gap-1 text-[10px] md:text-xs font-semibold text-neon hover:text-neon-dim transition-colors shrink-0"
              >
                <ExternalLink size={11} aria-hidden="true" />
                <span className="hidden sm:inline">Öffnen</span>
              </a>
            </div>

            {/* Vorschau — Desktop: Live-Iframe. Mobile: CTA-Karte (Iframe ist auf
                Mobile-Browsern unzuverlässig: Memory-Limits, third-party-Restrictions). */}
            <div className="neon-project-window relative h-[calc(100%-1.75rem)] md:h-[calc(100%-2.75rem)] bg-white overflow-hidden">
              {/* Desktop: echtes Iframe */}
              <iframe
                src={project.href}
                title={`Live-Vorschau ${project.name}`}
                loading="lazy"
                className="hidden md:block absolute inset-0 w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin"
                referrerPolicy="no-referrer"
              />

              {/* Mobile: Vorschau-Karte mit CTA */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 py-6 md:hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #0e2a18 0%, #0a1a0f 100%)',
                }}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neon/80 mb-3">
                  {project.category}
                </span>
                <h4 className="text-2xl font-black text-white leading-tight mb-2">
                  {project.name}
                </h4>
                <p className="text-white/60 text-xs mb-5 max-w-[18rem]">
                  Mit Terminbuchung und Energierechner
                </p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-neon text-text-dark text-sm font-bold px-5 py-2.5 rounded-full shadow-[0_8px_24px_-6px_rgba(197,247,79,0.5)] active:scale-95 transition-transform"
                >
                  <ExternalLink size={14} />
                  Website öffnen
                </a>
                <span className="mt-4 text-[10px] text-white/40 uppercase tracking-[0.2em]">
                  Live-Vorschau
                </span>
              </div>
            </div>
          </ContainerScroll>
        </div>

        {/* Projektbeschreibung */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="neon-project-meta -mt-8 md:-mt-16 max-w-4xl mx-auto bg-white rounded-2xl border border-border-light shadow-sm p-6 md:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-neon-dim">
              {project.category}
            </span>
            <span className="flex items-center gap-1.5 bg-neon text-text-dark text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-text-dark animate-pulse" />
              Live
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-text-dark mb-2">
            {project.name}
          </h3>
          <p className="text-text-muted text-sm md:text-base leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-full bg-warm-gray text-text-muted border border-border-light"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-text-muted text-sm mb-4">Ihr Projekt könnte hier stehen.</p>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 bg-text-dark text-off-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-text-dark/80 transition-all duration-200"
          >
            Website anfragen
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
