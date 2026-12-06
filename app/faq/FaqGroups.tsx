'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { FAQItem } from '@/components/home/FAQ'
import { faqGroups } from './faq-data'

export default function FaqGroups() {
  const reduced = useReducedMotion()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-16">
      {/* Section jump list */}
      <nav aria-label="Themen" className="lg:col-span-1">
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4">Themen</p>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {faqGroups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-border-light bg-white px-4 text-sm font-medium text-text-dark transition-colors hover:border-neon-dim lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:hover:text-neon-dim"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="lg:col-span-3 flex flex-col gap-10 md:gap-12">
        {faqGroups.map((group, i) => (
          <motion.section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-heading`}
            className="scroll-mt-28"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : Math.min(i, 2) * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id={`${group.id}-heading`} className="heading-card text-text-dark mb-4 flex items-center gap-3">
              <span className="h-px w-6 bg-neon-dim" aria-hidden="true" />
              {group.title}
            </h2>
            <div className="bg-white rounded-2xl px-6 py-2 border border-border-light">
              {group.entries.map((entry) => (
                <FAQItem
                  key={entry.question}
                  question={entry.question}
                  answer={
                    <>
                      <p>{entry.answer}</p>
                      {entry.link && (
                        <p className="mt-2">
                          <Link
                            href={entry.link.href}
                            className="text-neon-dim font-semibold underline underline-offset-4 hover:text-text-dark"
                          >
                            {entry.link.label}
                          </Link>
                        </p>
                      )}
                    </>
                  }
                />
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  )
}
