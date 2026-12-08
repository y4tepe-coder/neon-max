'use client'

import { useEffect, useRef } from 'react'

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const range = document.documentElement.scrollHeight - window.innerHeight
      const progress = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(queue) : null
    observer?.observe(document.body)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    window.addEventListener('pageshow', queue)
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      window.removeEventListener('pageshow', queue)
    }
  }, [])

  return <div ref={bar} aria-hidden="true"
    className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-[2px] origin-left bg-neon"
    style={{ transform: 'scaleX(0)' }} />
}
