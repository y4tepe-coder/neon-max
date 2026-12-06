'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BriefcaseBusiness, Rocket, Handshake, Users } from 'lucide-react'

const cards = [
  {
    icon: BriefcaseBusiness,
    title: 'Freelancer',
    text:
      'Zeigen Sie Ihre Arbeit und erhalten Sie Anfragen.',
  },
  {
    icon: Rocket,
    title: 'Gründer',
    text:
      'Machen Sie Ihr erstes Angebot sichtbar.',
  },
  {
    icon: Handshake,
    title: 'Selbstständige',
    text:
      'Zeigen Sie Ihre Leistungen und wie Sie arbeiten.',
  },
  {
    icon: Users,
    title: 'Handwerk & kleine Betriebe',
    text:
      'Zeigen Sie Ihre Leistungen und wo Sie tätig sind.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
}

export default function ZeitSparen() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="fuer-wen"
      className="section-pad bg-off-white"
      aria-labelledby="fuer-wen-heading"
    >
      <div className="container-xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12 md:mb-14"
        >
          <h2
            id="fuer-wen-heading"
            className="heading-section text-text-dark mb-5 text-balance"
          >
            Für wen wir arbeiten
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {cards.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={itemVariants}
              className="bg-white rounded-2xl p-6 border border-border-light"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-neon/10 flex items-center justify-center">
                  <Icon size={23} className="text-neon-dim" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-text-dark text-lg leading-snug">{title}</h3>
              </div>
              <p className="text-text-muted text-base leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
