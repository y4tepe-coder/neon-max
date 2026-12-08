import { BentoFeatures } from '@/components/ui/animated-bento-features'

export default function ServicesOverview() {
  return (
    <BentoFeatures
      id="leistungen"
      data-nav-theme="dark"
      aria-labelledby="services-title"
      heading={<span id="services-title">Was ich für Sie umsetze</span>}
      ids={{
        connect: 'websites',
        performance: 'neuer-auftritt',
        action: 'kontaktwege',
        assets: 'inhalte',
        flow: 'automationen-kurz',
      }}
      actionLabel="Telefonat buchen"
      actionHref="#kontakt-telefon"
      flowHref="/automationen"
    />
  )
}
