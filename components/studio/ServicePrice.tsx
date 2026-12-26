import { ArrowUpRight } from 'lucide-react'
import { einstiegspreis } from '@/lib/preise'
import { services } from './services'
import s from './ServicePrice.module.css'

const examples = {
  '3d': {
    description:
      'Für eine Wohnung modelliere ich die Räume nach Ihrem Grundriss und richte sie ein. Den fertigen Rundgang teilen Sie per Link.',
    href: '/westpark?wohnung=A.05&raum=wohnbereich',
    label: 'Beispielwohnung in 3D betreten',
  },
  webdesign: {
    description:
      'Für ein Redesign überarbeite ich die Struktur und Gestaltung Ihrer bestehenden Website und setze sie für Desktop und Smartphone um.',
    href: '#webprojekte',
    label: 'Webprojekte ansehen',
  },
}

export default function ServicePrice({ category }: { category?: keyof typeof examples }) {
  const example = category && examples[category]
  return (
    <section className={s.price} id="preise" aria-labelledby="preis-title">
      <div className={s.inner}>
        <div className={s.lead}>
          <h2 id="preis-title">
            Ihr Projekt startet ab <strong>{einstiegspreis}</strong>
          </h2>
          <p>
            Im kostenlosen Erstgespräch klären wir den Umfang. Danach erhalten Sie Ihr persönliches Angebot.
          </p>
        </div>
        {example ? (
          <div className={s.detail}>
            <h3>{category === '3d' ? 'Begehbare Wohnung' : 'Website-Redesign'}</h3>
            <p>{example.description}</p>
            <a className={s.example} href={example.href}>
              {example.label}
              <ArrowUpRight aria-hidden size={18} />
            </a>
          </div>
        ) : (
          <div className={s.options}>
            {services.map((item) => (
              <a key={item.href} href={item.href + '#preise'}>
                <span>
                  {item.title}
                  <small>{item.example}</small>
                </span>
                <ArrowUpRight aria-hidden size={23} />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
