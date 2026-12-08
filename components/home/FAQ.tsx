'use client'

// Accordion item after 21st.dev "Centered Accordion FAQ" (faqs-01) by ln-dev7
// https://21st.dev/@ln-dev7/components/faqs-01 – centered headline, accordion list, contact callout.
import { useId, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FAQItem({ question, answer, defaultOpen = false }: { question: string; answer: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="border-b border-text-dark/[0.08] last:border-0">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
        >
          <span className="text-base font-semibold leading-snug text-text-dark md:text-lg">{question}</span>
          <span
            className={cn(
              'grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]',
              open ? 'rotate-45 border-text-dark bg-text-dark text-neon' : 'border-text-dark/15 text-text-dark group-hover:border-text-dark/40',
            )}
          >
            <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pr-12 text-[15px] leading-relaxed text-text-muted md:text-base">{answer}</div>
        </div>
      </div>
    </div>
  )
}
