import type { ReactNode } from 'react'
import { Plus } from 'lucide-react'

export function FAQItem({ question, answer, defaultOpen = false }: { question: string; answer: ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-text-dark/[0.08] last:border-0">
      <summary className="cursor-pointer list-none rounded-sm py-5 text-left focus-visible:outline-text-dark md:py-6 [&::-webkit-details-marker]:hidden">
        <h2 className="flex items-center justify-between gap-4 pr-2">
          <span className="text-lg font-medium tracking-[-.02em] leading-snug text-text-dark md:text-[1.38rem]">{question}</span>
          <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-text-dark/15 text-text-dark transition-[transform,background-color] duration-300 group-hover:border-text-dark/40 group-open:rotate-45 group-open:border-text-dark group-open:bg-text-dark group-open:text-neon">
            <Plus size={16} strokeWidth={2.4} />
          </span>
        </h2>
      </summary>
      <div className="pb-6 pr-4 text-[15px] leading-relaxed text-text-muted sm:pr-12 md:text-base">{answer}</div>
    </details>
  )
}
