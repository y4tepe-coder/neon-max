'use client'

const items = ['Neue Websites', 'Website erneuern', 'Für Handy und Computer', 'Persönlich betreut', 'Region Stuttgart', 'Automationen']

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
    </svg>
  )
}

export function MarqueeBanner() {
  return (
    <div className="relative z-20 -mt-6 overflow-hidden bg-transparent py-6" aria-hidden="true">
      <div className="-mx-4 -rotate-[1.4deg] bg-neon py-4 shadow-[0_20px_50px_-20px_rgba(197,247,79,.5)]">
        <div className="neon-marquee flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {items.map((item) => (
                <span key={item + k} className="flex items-center gap-6 whitespace-nowrap px-6 text-base font-bold uppercase tracking-[0.08em] text-text-dark md:text-lg">
                  {item}
                  <Star />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes neon-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .neon-marquee { animation: neon-marquee 38s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .neon-marquee { animation: none; } }
      `}</style>
    </div>
  )
}
