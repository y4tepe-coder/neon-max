'use client'

import { useEffect } from 'react'

// Some browsers still have the former permanent /preise → /#preise
// redirect cached. The old fragment must resolve to a different path there.
const destinations: Record<string, string> = {
  '#preise': '/leistungen#preise',
  '#ueber-neon': '/ueber-neon-bw',
  '#webdesign': '/webdesign',
  '#projekte': '/projekte',
  '#projekt': '/projekte',
  '#villa': '/villa-am-obstgarten',
  '#leistungen': '/leistungen',
  '#automationen-kurz': '/leistungen',
  '#grundriss': '/3d-visualisierung#villa',
  '#vergleich': '/3d-visualisierung#villa',
}
export default function PreviousLinks() {
  useEffect(() => {
    function follow() {
      const h = location.hash
      const destination =
        destinations[h] ||
        (/^#(entstehung|weitergeben|entdecken|besichtigung)$/.test(h)
          ? '/3d-visualisierung' + h
          : /^#(websites|neuer-auftritt|kontaktwege|inhalte|ablauf|fuer-wen)$/.test(h)
            ? '/webdesign' + h
            : null)
      if (!destination) return
      // A query also avoids replaying a previously cached 308 back to this same hash.
      const target = new URL(destination, location.origin)
      target.search = location.search
      if (h === '#preise' || h === '#leistungen') target.searchParams.set('via', 'start')
      location.replace(target.href)
    }
    follow()
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [])
  return null
}
