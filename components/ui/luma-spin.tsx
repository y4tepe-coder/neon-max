import s from './luma-spin.module.css'

// Luma Spin by @theritikk. The enclosing status supplies the loading label.
export function LumaSpin({ compact = false }: { compact?: boolean }) {
  return (
    <span className={s.spin} data-luma={compact ? 'compact' : 'full'} aria-hidden="true">
      <span />
      <span />
    </span>
  )
}

export { LumaSpin as Component }
export default LumaSpin
