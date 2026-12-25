'use client'

import { ArrowUpRight, Plus } from 'lucide-react'
import { useRef } from 'react'
import NearPhoto from './NearPhoto'
import { services } from './services'
import s from './Sections.module.css'

export default function ServiceList() {
  const timer = useRef<number>()
  const pinned = useRef<HTMLDetailsElement | null>(null)
  function clear() {
    clearTimeout(timer.current)
  }
  function choose(node: HTMLDetailsElement) {
    node.parentElement?.querySelectorAll('details[open]').forEach((item) => {
      if (item !== node) item.removeAttribute('open')
    })
    node.open = true
  }
  return (
    <div onPointerLeave={clear}>
      {services.map(({ title, text, label, href, image }, i) => (
        <details
          key={title}
          className={s.entry}
          name="dienst"
          onPointerEnter={(e) => {
            if (e.pointerType !== 'mouse' || !matchMedia('(hover:hover) and (min-width: 761px)').matches)
              return
            const el = e.currentTarget
            if (el.parentElement?.querySelector('details:focus-within a:focus-visible')) return
            clear()
            timer.current = window.setTimeout(() => {
              if (el.isConnected && el.matches(':hover')) {
                pinned.current = null
                choose(el)
              }
            }, 175)
          }}
          onPointerLeave={clear}
        >
          <summary
            onClick={(e) => {
              clear()
              const el = e.currentTarget.parentElement as HTMLDetailsElement
              // Clicking a preview once keeps it open even when the pointer moves to its links.
              if (
                e.detail &&
                el.open &&
                pinned.current !== el &&
                matchMedia('(hover:hover) and (min-width:761px)').matches
              ) {
                e.preventDefault()
                pinned.current = el
              } else pinned.current = el.open ? null : el
            }}
          >
            <small>0{i + 1}</small>
            {title}
            <Plus strokeWidth={1.45} size={24} aria-hidden />
          </summary>
          <div className={s.reveal}>
            <a href={href} aria-label={label} className={s.thumb}>
              <NearPhoto name={image} alt="" distance={45} sizes="(max-width:760px) 85vw, 230px" />
            </a>
            <div>
              <p>{text}</p>
              <a href={href} className={s.link}>
                {label} <ArrowUpRight size={17} aria-hidden />
              </a>
              {i === 1 && (
                <a href="/westpark#panorama" className={s.link}>
                  360°-Tour ansehen <ArrowUpRight size={17} aria-hidden />
                </a>
              )}
            </div>
          </div>
        </details>
      ))}
    </div>
  )
}
