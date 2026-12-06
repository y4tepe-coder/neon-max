'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FAQItem } from '@/components/home/FAQ'
import { Reveal } from '@/components/premium/Reveal'
import { faqGroups } from './faq-data'

export default function FaqGroups() {
  const [active, setActive] = useState(faqGroups[0].id)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    faqGroups.forEach((g) => {
      const el = document.getElementById(g.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <nav aria-label="Themen" className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-28">
          <p className="mb-4 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">Themen</p>
          <ul className="flex flex-col gap-1">
            {faqGroups.map((group, i) => {
              const on = active === group.id
              return (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                      on ? 'bg-text-dark text-off-white' : 'text-text-muted hover:bg-text-dark/[0.04] hover:text-text-dark'
                    }`}
                  >
                    <span className={`text-xs tabular-nums ${on ? 'text-neon' : 'text-text-muted/70'}`}>{String(i + 1).padStart(2, '0')}</span>
                    {group.title}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>

      <div className="flex flex-col gap-12 md:gap-16 lg:col-span-9">
        {faqGroups.map((group, i) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-28">
            <Reveal>
              <h2 id={`${group.id}-heading`} className="mb-5 flex items-baseline gap-3 text-2xl font-bold tracking-[-0.02em] text-text-dark md:text-[1.75rem]">
                <span className="text-sm font-semibold tabular-nums text-text-muted">{String(i + 1).padStart(2, '0')}</span>
                {group.title}
              </h2>
              <div className="rounded-[24px] border border-text-dark/[0.08] bg-white px-5 shadow-[0_1px_2px_rgba(0,0,0,.04),0_30px_60px_-45px_rgba(0,0,0,.35)] sm:px-8">
                {group.entries.map((entry) => (
                  <FAQItem
                    key={entry.question}
                    question={entry.question}
                    answer={
                      <>
                        <p>{entry.answer}</p>
                        {entry.link && (
                          <p className="mt-3">
                            <Link
                              href={entry.link.href}
                              className="inline-flex items-center gap-1.5 font-semibold text-text-dark underline decoration-neon decoration-2 underline-offset-4 hover:decoration-text-dark"
                            >
                              {entry.link.label}
                              <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                          </p>
                        )}
                      </>
                    }
                  />
                ))}
              </div>
            </Reveal>
          </section>
        ))}
      </div>
    </div>
  )
}
