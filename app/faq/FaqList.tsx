'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FAQItem } from '@/components/home/FAQ'
import { Reveal } from '@/components/premium/Reveal'
import { faqEntries } from './faq-data'

export default function FaqList() {
  return (
    <Reveal className="mx-auto max-w-3xl rounded-[28px] border border-text-dark/[0.08] bg-white px-6 shadow-[0_1px_2px_rgba(0,0,0,.04),0_30px_60px_-45px_rgba(0,0,0,.35)] md:px-9">
      {faqEntries.map((entry, i) => (
        <FAQItem
          key={entry.question}
          question={entry.question}
          defaultOpen={i === 0}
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
    </Reveal>
  )
}
