'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import styles from './ContactMessageForm.module.css'

const inputClass = 'mt-2 w-full min-w-0 rounded-2xl border border-[#62665c] bg-black/40 px-4 py-3.5 text-base text-off-white outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-white/60 hover:border-[#93988b] focus-visible:border-neon/70 focus-visible:bg-black/60 focus-visible:ring-4 focus-visible:ring-neon/15'

type ContactMessageFormProps = {
  topic?: 'webdesign' | 'automationen' | 'kontakt'
  className?: string
  labelledBy?: string
  appearance?: 'dark' | 'light'
}

export default function ContactMessageForm({
  topic = 'webdesign',
  className = '',
  labelledBy,
  appearance = 'dark',
}: ContactMessageFormProps) {
  const id = useId()
  const sending = useRef(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    for (const [field, hint] of [['name', 'Bitte geben Sie Ihren Namen ein.'], ['message', 'Bitte schreiben Sie eine kurze Nachricht.']]) {
      const input = form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement
      if (!input.value.trim()) {
        input.setCustomValidity(hint)
        input.reportValidity()
        return
      }
    }
    const fields = new FormData(form)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20000)
    sending.current = true
    setStatus('sending')
    setError('')
    try {
      const result = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(fields), topic }),
        signal: controller.signal,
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
      setError('Der Versand konnte nicht bestätigt werden. Sie können mir auch direkt per E-Mail schreiben.')
      setStatus('failed')
    } finally {
      window.clearTimeout(timeout)
      sending.current = false
    }
  }

  return (
    <form onSubmit={submit} onInput={event => {
      const input = event.target
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) input.setCustomValidity('')
      if (status === 'sent' || status === 'failed') setStatus('idle')
    }} method="post" action="/api/contact" aria-labelledby={labelledBy ?? id + '-title'}
      className={'relative w-full rounded-[28px] border border-white/10 bg-[#141414]/80 p-5 text-left shadow-[0_40px_90px_-40px_rgba(0,0,0,.9)] backdrop-blur-xl sm:p-8 ' + (appearance === 'light' ? styles.lightForm : '') + ' ' + className}>
      {!labelledBy && <>
        <h3 id={id + '-title'} className="mb-1 text-xl font-semibold tracking-tight text-off-white">Schreiben Sie mir</h3>
        <p className="mb-6 text-sm text-white/55">Ein, zwei Sätze zu Ihrem Vorhaben reichen.</p>
      </>}
      <noscript>
        <style>{'[data-neon-form-fields], [data-neon-form-submit] { display: none !important }'}</style>
        <p>Schreiben Sie mir direkt <a href="mailto:y4tepe@gmail.com" className="underline">per E-Mail</a>.</p>
      </noscript>
      <fieldset data-neon-form-fields disabled={status === 'sending'} className="m-0 min-w-0 border-0 p-0">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="min-w-0 text-sm font-medium text-off-white">
            Name
            <input name="name" autoComplete="name" required maxLength={100} placeholder="Ihr Name" className={inputClass} />
          </label>
          <label className="min-w-0 text-sm font-medium text-off-white">
            E-Mail
            <input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="name@beispiel.de" className={inputClass} />
          </label>
        </div>
        <label className="mt-4 block text-sm font-medium text-off-white">
          Nachricht
          <textarea name="message" rows={4} required maxLength={2000} placeholder="Wobei kann ich Ihnen helfen?"
            className={inputClass + ' min-h-28 resize-y'} />
        </label>
        <div aria-hidden="true" hidden>
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </fieldset>
      <p className="mt-4 text-xs leading-relaxed text-white/55">
        Ich verwende Ihre Angaben, um Ihnen zu antworten. Mehr dazu in der{' '}
        <a href="/datenschutz" className="text-neon underline underline-offset-2">Datenschutzerklärung</a>.
      </p>
      <button data-neon-form-submit type="submit" aria-disabled={status === 'sending'} className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-neon px-7 py-3 font-semibold text-text-dark shadow-[0_10px_34px_-10px_rgba(197,247,79,.6)] transition-colors hover:bg-neon-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon aria-disabled:opacity-60 sm:w-auto">
        <Send size={17} aria-hidden="true" />
        {status === 'sending' ? 'Wird gesendet …' : 'Nachricht senden'}
      </button>
      <p role="status" className={status === 'sent' ? 'mt-3 text-sm text-neon' : 'sr-only'}>
        {status === 'sent' ? 'Vielen Dank! Ihre Nachricht wurde gesendet.' : status === 'sending' ? 'Ihre Nachricht wird gesendet.' : ''}
      </p>
      {status === 'failed' && <p role="alert" className="mt-3 text-sm text-red-200">{error} <a href="mailto:y4tepe@gmail.com" className="underline">Per E-Mail schreiben</a></p>}
    </form>
  )
}
