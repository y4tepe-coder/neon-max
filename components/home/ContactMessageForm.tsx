'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'

const inputClass = 'mt-1.5 w-full min-w-0 rounded-xl border border-white/25 bg-dark-bg px-3.5 py-3 text-base text-off-white outline-none focus-visible:border-neon focus-visible:ring-2 focus-visible:ring-neon/50'

export default function ContactMessageForm({ topic = 'webdesign' }: { topic?: 'webdesign' | 'automationen' | 'kontakt' }) {
  const id = useId()
  const sending = useRef(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    const fields = new FormData(form)
    sending.current = true
    setStatus('sending')
    setError('')
    try {
      const result = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(fields), topic }),
        signal: AbortSignal.timeout(15000),
      })
      const data = await result.json()
      if (!result.ok || data.success !== true) {
        setError(typeof data.error === 'string' ? data.error : 'Die Nachricht konnte nicht gesendet werden.')
        setStatus('failed')
        return
      }
      form.reset()
      setStatus('sent')
    } catch {
      setError('Der Versand konnte nicht bestätigt werden. Schreiben Sie uns bei Bedarf direkt per E-Mail.')
      setStatus('failed')
    } finally {
      sending.current = false
    }
  }

  return (
    <form onSubmit={submit} method="post" action="/api/contact" aria-labelledby={id + '-title'}
      className="mx-auto mt-8 max-w-xl rounded-2xl border border-white/15 bg-dark-card p-4 text-left sm:p-6">
      <h3 id={id + '-title'} className="mb-5 text-lg font-bold text-off-white">Kontaktformular</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="min-w-0 text-sm font-medium text-off-white">
          Name
          <input name="name" autoComplete="name" required maxLength={100} className={inputClass} />
        </label>
        <label className="min-w-0 text-sm font-medium text-off-white">
          E-Mail
          <input type="email" name="email" autoComplete="email" required maxLength={254} className={inputClass} />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium text-off-white">
        Nachricht
        <textarea name="message" rows={4} required maxLength={2000}
          className={inputClass + ' min-h-28 resize-y'} />
      </label>
      <div aria-hidden="true" hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-white/75">
        Wir verwenden Ihre Angaben zur Bearbeitung Ihrer Anfrage. Mehr dazu in der{' '}
        <a href="/datenschutz" className="text-neon underline underline-offset-2">Datenschutzerklärung</a>.
      </p>
      <button type="submit" disabled={status === 'sending'} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-neon px-5 py-3 font-semibold text-text-dark hover:bg-neon-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon disabled:opacity-60 sm:w-auto">
        <Send size={17} aria-hidden="true" />
        {status === 'sending' ? 'Wird gesendet …' : 'Nachricht senden'}
      </button>
      {status === 'sent' && <p role="status" className="mt-3 text-sm text-neon">Danke, Ihre Nachricht wurde gesendet.</p>}
      {status === 'failed' && <p role="alert" className="mt-3 text-sm text-red-200">{error} <a href="mailto:y4tepe@gmail.com" className="underline">Per E-Mail schreiben</a></p>}
    </form>
  )
}
