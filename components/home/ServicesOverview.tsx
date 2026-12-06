'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Globe2, Smartphone, PanelsTopLeft, MessageSquare, ArrowRight, type LucideIcon } from 'lucide-react'

interface Service {
  id: string
  icon: LucideIcon
  title: string
  text: string
}

const services: Service[] = [
  {
    id: 'websites',
    icon: Globe2,
    title: 'Neue Website',
    text:
      'Wir gestalten und bauen Ihre Website.',
  },
  {
    id: 'neuer-auftritt',
    icon: PanelsTopLeft,
    title: 'Website erneuern',
    text:
      'Wir verbessern Aufbau, Texte und Design.',
  },
  {
    id: 'mobile-websites',
    icon: Smartphone,
    title: 'Für Handy und Computer',
    text:
      'Ihre Website bleibt auf kleinen Bildschirmen gut lesbar.',
  },
  {
    id: 'kontaktwege',
    icon: MessageSquare,
    title: 'Kontakt und Termine',
    text:
      'Mit Kontaktformular oder Terminbuchung, wenn Sie das möchten.',
  },
]

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon

  return (
    <motion.div
      id={service.id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative rounded-2xl p-7 border transition-all duration-300"
      style={{
        background:   '#141e00',
        borderColor:  'rgba(197,247,79,0.3)',
      }}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(197,247,79,0.55), 0 0 28px rgba(197,247,79,0.08)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-5">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300"
          style={{ background: 'rgba(197,247,79,0.15)' }}
          aria-hidden="true"
        >
          <Icon
            size={22}
            style={{ color: '#C5F74F' }}
            className="transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <div className="flex flex-col gap-2">
          <h3
            className="text-lg font-semibold leading-snug"
            style={{ color: '#F8FAFC' }}
          >
            {service.title}
          </h3>
          <p
            className="neon-home-service-text text-sm leading-relaxed"
            style={{ color: 'rgba(248,250,252,0.6)' }}
          >
            {service.text}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesOverview() {
  const headingRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })

  return (
    <section
      id="leistungen"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: '#0A1400' }}
      aria-labelledby="services-heading"
    >
      <div
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(197,247,79,0.4), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div ref={headingRef} className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest border mb-6"
            style={{
              background:   'rgba(197,247,79,0.09)',
              borderColor:  'rgba(197,247,79,0.3)',
              color:        '#C5F74F',
            }}
          >
            Leistungen
          </motion.span>

          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight"
            style={{ color: '#F8FAFC' }}
          >
            Ihre Website.{' '}
            <span
              className="relative inline-block"
              style={{ color: '#C5F74F' }}
            >
              Neu oder neu gedacht.
            </span>
          </motion.h2>

        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            href="#kontakt"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-neon px-7 py-3 text-base font-bold text-text-dark transition-colors hover:bg-neon-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
          >
            Website anfragen
            <ArrowRight size={14} />
          </Link>
        </motion.div>

      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-px pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(197,247,79,0.2), transparent)',
        }}
        aria-hidden="true"
      />
    </section>
  )
}
