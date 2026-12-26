'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { services } from '../studio/services'
import Photo from '../studio/Photo'
import s from './Chrome.module.css'

export default function ServiceMenu({
  mobile = false,
  dialogOpen,
  follow,
  path,
}: {
  mobile?: boolean
  dialogOpen: boolean
  follow: () => void
  path: string
}) {
  const [open, show] = useState(false)
  const [seen, load] = useState(false)
  const area = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const timer = useRef<number>()
  const id = mobile ? 'mobile-angebote' : 'angebote'
  function reveal(value: boolean) {
    clearTimeout(timer.current)
    if (value) load(true)
    show(value)
  }
  function visit() {
    reveal(false)
    follow()
  }
  useEffect(() => {
    if (mobile) reveal(dialogOpen)
    return () => clearTimeout(timer.current)
  }, [mobile, dialogOpen])
  useEffect(() => {
    if (!open) return
    function outside(e: PointerEvent) {
      if (!mobile && !area.current?.contains(e.target as Node)) reveal(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (area.current?.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true })
        reveal(false)
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open, mobile])
  return (
    <div
      ref={area}
      className={s.services}
      data-open={open}
      onPointerEnter={(e) => {
        if (!mobile && e.pointerType === 'mouse' && matchMedia('(hover:hover)').matches) {
          clearTimeout(timer.current)
          timer.current = window.setTimeout(() => reveal(true), 100)
        }
      }}
      onPointerLeave={() => {
        clearTimeout(timer.current)
        if (!mobile && !area.current?.matches(':focus-within'))
          timer.current = window.setTimeout(() => reveal(false), 180)
      }}
      onBlur={(e) => {
        if (!mobile && !e.currentTarget.contains(e.relatedTarget)) reveal(false)
      }}
    >
      <div className={s.serviceHead}>
        <a href="/leistungen" aria-current={path === '/leistungen' ? 'page' : undefined} onClick={visit}>
          Leistungen
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-label="Leistungsübersicht"
          aria-controls={id}
          ref={toggle}
          onClick={() => reveal(!open)}
        >
          <ChevronDown size={mobile ? 22 : 15} aria-hidden />
        </button>
      </div>
      <div id={id} className={s.flyout} aria-hidden={!open}>
        <div className={s.tray}>
          {services.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={path === item.href ? 'page' : undefined}
              tabIndex={open ? 0 : -1}
              onClick={visit}
            >
              <span>{seen && <Photo name={item.image} alt="" sizes="210px" loading="eager" />}</span>
              {item.title}
            </a>
          ))}
          <a className={s.rate} href="/leistungen#preise" onClick={visit} tabIndex={open ? 0 : -1}>
            Preise <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  )
}
