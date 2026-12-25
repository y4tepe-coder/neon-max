import type { ReactNode } from 'react'
import { Reveal } from '@/components/premium/Reveal'
import styles from './StudioTransition.module.css'

export default function StudioTransition({ children }: { children: ReactNode }) {
  return (
    <Reveal className={`local-landscape ${styles.landscape}`} y={6}
      role="img" aria-label="Illustration von Stuttgart mit Fernsehturm und Weinbergen">
      {children}
    </Reveal>
  )
}
