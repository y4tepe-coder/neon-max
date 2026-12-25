import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FAQItem } from '@/components/home/FAQ'
import { faqEntries } from './faq-data'

export default function FaqList() {
  return (
    <div className="mx-auto max-w-[1060px] border-y border-text-dark/15">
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
    </div>
  )
}
