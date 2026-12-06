'use client'

import { Check, MessageCircle, MousePointer2 } from 'lucide-react'
import { StackingDeck, type DeckCard } from '@/components/ui/scroll-stacking-cards'
import { Eyebrow } from '@/components/premium/Reveal'

function StepText({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="relative z-10 flex flex-col">
      <span className="text-[4.5rem] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(197,247,79,.55)] md:text-[7rem]">
        {n}
      </span>
      <h3 className="mt-4 text-2xl font-bold tracking-tight text-off-white md:mt-6 md:text-4xl">{title}</h3>
      <p className="mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-white/65 md:text-lg">{text}</p>
    </div>
  )
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full min-h-0 overflow-hidden rounded-[20px] border border-white/[0.07] bg-[#1a1a1a] p-4 md:p-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 80% 0%, rgba(74,122,16,.35), transparent 70%)' }} />
      <div className="relative h-full">{children}</div>
    </div>
  )
}

function Bubble({ me = false, children }: { me?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex ${me ? 'justify-end' : 'justify-start'}`}>
      <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-snug md:text-[15px] ${me ? 'rounded-br-md bg-neon text-text-dark' : 'rounded-bl-md bg-white/[0.07] text-white/85'}`}>
        {children}
      </p>
    </div>
  )
}

const VisualTalk = () => (
  <Panel>
    <div className="flex h-full flex-col justify-center gap-3">
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
        <MessageCircle size={14} aria-hidden="true" /> Erstes Gespräch · Beispiel
      </div>
      <Bubble>Was bieten Sie an – und für wen?</Bubble>
      <Bubble me>Ich mache mich gerade als Fotografin selbstständig.</Bubble>
      <Bubble>Was sollen Besucher als Erstes sehen?</Bubble>
      <Bubble me>Meine Arbeiten und wie man mich bucht.</Bubble>
    </div>
  </Panel>
)

const VisualDraft = () => (
  <Panel>
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="h-3 w-20 rounded-full bg-white/20" />
        <span className="flex gap-2"><span className="h-3 w-10 rounded-full bg-white/10" /><span className="h-3 w-10 rounded-full bg-white/10" /><span className="h-3 w-14 rounded-full bg-neon/80" /></span>
      </div>
      <div className="grid flex-1 grid-cols-5 gap-3">
        <div className="col-span-3 flex flex-col justify-center gap-2.5 rounded-xl border border-dashed border-white/15 p-4">
          <span className="h-5 w-11/12 rounded-md bg-white/25" />
          <span className="h-5 w-8/12 rounded-md bg-white/25" />
          <span className="mt-2 h-2.5 w-10/12 rounded-full bg-white/10" />
          <span className="h-2.5 w-9/12 rounded-full bg-white/10" />
          <span className="mt-3 h-8 w-28 rounded-full bg-neon" />
        </div>
        <div className="col-span-2 rounded-xl bg-[linear-gradient(135deg,#1A2E04,#4A7A10)]" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => <span key={i} className="h-14 rounded-xl border border-dashed border-white/15 md:h-20" />)}
      </div>
    </div>
  </Panel>
)

const VisualPreview = () => (
  <Panel>
    <div className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-[#0f0f0f]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-2 rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] text-white/45">vorschau · nur für Sie sichtbar</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/projekte/envt-desktop.jpg" alt="" className="h-full w-full object-cover object-top opacity-80" loading="lazy" />
      <div className="absolute left-[12%] top-[34%] flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-neon text-xs font-bold text-text-dark shadow-lg">1</span>
        <span className="rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-text-dark shadow-xl">Überschrift etwas kürzer?</span>
      </div>
      <div className="absolute bottom-[18%] right-[10%] flex items-center gap-2">
        <span className="rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-text-dark shadow-xl">Button passt so</span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-neon text-text-dark shadow-lg"><Check size={14} strokeWidth={3} /></span>
      </div>
      <MousePointer2 className="absolute right-[34%] top-[56%] h-6 w-6 fill-white text-text-dark drop-shadow" aria-hidden="true" />
    </div>
  </Panel>
)

const VisualLive = () => (
  <Panel>
    <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
      <div className="w-full max-w-xs rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-off-white">Ihre Freigabe</span>
          <span className="relative inline-flex h-7 w-12 items-center rounded-full bg-neon p-1"><span className="ml-auto h-5 w-5 rounded-full bg-text-dark" /></span>
        </div>
        <p className="mt-1 text-xs text-white/45">Ohne Ihr Okay geht nichts online.</p>
      </div>
      <div className="relative">
        <span className="neon-ping absolute inset-0 rounded-full bg-neon/40" aria-hidden="true" />
        <span className="relative grid h-20 w-20 place-items-center rounded-full bg-neon text-text-dark shadow-[0_0_60px_rgba(197,247,79,.45)]">
          <Check size={34} strokeWidth={3} aria-hidden="true" />
        </span>
      </div>
      <span className="text-lg font-semibold text-off-white">Ihre Website ist online.</span>
    </div>
  </Panel>
)

const steps = [
  { n: '01', title: 'Kennenlernen', text: 'Sie erzählen kurz, was Sie anbieten und wen Sie erreichen möchten. Texte und Bilder müssen noch nicht fertig sein.', visual: <VisualTalk /> },
  { n: '02', title: 'Aufbau und Entwurf', text: 'Wir legen fest, was Besucher auf Ihrer Website finden sollen. Danach entsteht der Entwurf – passend zu Ihnen und Ihrem Angebot.', visual: <VisualDraft /> },
  { n: '03', title: 'Vorschau und Feedback', text: 'Sie sehen Ihre Website als Vorschau und sagen, was noch anders sein soll. Wir besprechen die Änderungen gemeinsam.', visual: <VisualPreview /> },
  { n: '04', title: 'Online nach Freigabe', text: 'Erst wenn Sie zustimmen, geht Ihre Website online. Bis dahin bleibt alles eine Vorschau.', visual: <VisualLive /> },
]

const cards: DeckCard[] = steps.map((s, i) => ({
  id: s.n,
  label: `Schritt ${i + 1}: ${s.title}. ${s.text}`,
  background: 'linear-gradient(160deg,#1b1b1b 0%,#121212 55%,#0e1502 100%)',
  corner: <span className="text-sm font-semibold tracking-tight">Schritt {i + 1} <span className="text-text-muted">/ {steps.length}</span></span>,
  content: (
    <div className="grid h-full grid-rows-[auto_minmax(0,1fr)] gap-5 p-6 pb-16 md:grid-cols-2 md:grid-rows-1 md:gap-10 md:p-12 md:pb-12">
      <StepText n={s.n} title={s.title} text={s.text} />
      <div className="min-h-0 md:py-2">{s.visual}</div>
    </div>
  ),
}))

export default function ProcessSection() {
  return (
    <div id="ablauf" className="relative">
      <StackingDeck
        cards={cards}
        ground="#F8F7F4"
        ariaLabel="So entsteht Ihre Website"
        header={
          <div className="mx-auto mb-4 flex max-w-[1180px] flex-col gap-2 md:mb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="hidden md:block"><Eyebrow>Ablauf</Eyebrow></div>
              <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-text-dark md:mt-4 md:text-5xl">So entsteht Ihre Website.</h2>
            </div>
            <p className="max-w-sm text-sm text-text-muted md:text-base">Vier Schritte. Online geht nur, was Sie freigegeben haben.</p>
          </div>
        }
      />
    </div>
  )
}
