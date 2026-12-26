'use client'
import { useRef, useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { createPortal } from 'react-dom'
import { Rotate3d, X } from 'lucide-react'
import type { Modell } from '@/components/rundgang/typen'
import { LumaSpin } from '@/components/ui/luma-spin'
import s from './Tour.module.css'

const Blick = dynamic(() => import('./Blick'), {
  ssr: false,
  loading: () => (
    <span role="status" className={s.wait}>
      <LumaSpin /> 360°-Ansicht wird geladen
    </span>
  ),
})

export default function Tour({ project }: { project: Modell }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, active] = useState(false)
  useEffect(() => {
    if (!open) return
    const modal = dlg.current!
    modal.showModal()
    return () => {
      modal.close()
    }
  }, [open])
  function close() {
    active(false)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }
  const name = project === 'west' ? 'Westpark · A.05' : 'Doppelhaus · Haus A'
  return (
    <>
      <button
        type="button"
        className={s.start}
        aria-haspopup="dialog"
        ref={trigger}
        onClick={() => active(true)}
        data-open-tour
      >
        <Rotate3d size={22} strokeWidth={1.54} aria-hidden /> 360°-Tour starten
      </button>
      <noscript>
        <style>{'[data-open-tour]{display:none}'}</style>
      </noscript>
      {open &&
        createPortal(
          <dialog
            ref={dlg}
            className={s.dialog}
            aria-label={'360°-Tour · ' + name}
            onCancel={(e) => {
              e.preventDefault()
              close()
            }}
          >
            <header className={s.head}>
              <span>{name}</span>
              <button type="button" aria-label="360°-Tour schließen" onClick={close}>
                <X size={22} aria-hidden />
              </button>
            </header>
            <Blick project={project} />
          </dialog>,
          document.body,
        )}
    </>
  )
}
