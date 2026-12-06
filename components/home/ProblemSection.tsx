'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Smartphone, LayoutList, MessageCircle } from 'lucide-react'

const problems = [
  {
    icon: LayoutList,
    color: 'bg-orange-50 text-orange-500',
    title: 'Ihr Angebot auf einen Blick',
    description:
      'Besucher verstehen auf Anhieb, was Sie anbieten.',
  },
  {
    icon: Smartphone,
    color: 'bg-lime-50 text-lime-600',
    title: 'Wichtiges schnell finden',
    description:
      'Besucher finden die Informationen, die sie für ihre Entscheidung brauchen.',
  },
  {
    icon: MessageCircle,
    color: 'bg-amber-50 text-amber-500',
    title: 'Einfach Kontakt aufnehmen',
    description:
      'Interessierte müssen nicht nach Ihren Kontaktdaten suchen.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
}

export default function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="neon-home-benefits section-pad bg-warm-gray" aria-labelledby="problem-heading">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="max-w-2xl mb-14"
        >
          <p className="text-neon-dim text-sm font-semibold uppercase tracking-widest mb-4">
            Vorteile
          </p>
          <h2 id="problem-heading" className="heading-section text-text-dark mb-5 text-balance">
            Schnell verstehen. Einfach anfragen.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {problems.map((problem) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={problem.title}
                variants={itemVariants}
                className="bg-white rounded-2xl p-6 border border-border-light card-hover cursor-default"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${problem.color}`}>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-text-dark mb-2 text-base">{problem.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{problem.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
