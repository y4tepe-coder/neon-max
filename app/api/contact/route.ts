import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { isIP } from 'node:net'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

// Same Hostinger mail transport and recipient as the existing customer portal.
const sendmail = '/usr/sbin/hsendmail'
const recipient = 'y4tepe@gmail.com'
const maxBytes = 12 * 1024
const slotMs = 10 * 60 * 1000
const buckets = new Map<string, number>()
let slotEnds = 0
let slotCount = 0

function reply(status: number, body: Record<string, unknown>, retryAfter?: number) {
  return NextResponse.json(body, { status, headers: {
    'Cache-Control': 'no-store',
    ...(retryAfter === undefined ? {} : { 'Retry-After': String(retryAfter) }),
  } })
}

function allowOrigin(request: Request) {
  const origin = request.headers.get('origin') ?? ''
  if (origin === 'https://neon-bw.de' || origin === 'https://www.neon-bw.de') return true
  return process.env.NODE_ENV !== 'production' && /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(origin)
}

function throttle(request: Request) {
  const now = Date.now()
  if (now >= slotEnds) {
    buckets.clear()
    slotEnds = now + slotMs
    slotCount = 0
  }
  const headers = [request.headers.get('cf-connecting-ip'), request.headers.get('x-real-ip'),
    request.headers.get('x-forwarded-for')?.split(',')[0]]
  const ip = headers.map(value => value?.trim() || '').find(value => isIP(value)) || 'unknown'
  const count = buckets.get(ip) ?? 0
  if (slotCount >= 60 || count >= 5) return Math.max(1, Math.ceil((slotEnds - now) / 1000))
  buckets.set(ip, count + 1)
  slotCount++
  return 0
}

async function parseBody(request: Request): Promise<Record<string, unknown>> {
  const length = request.headers.get('content-length')
  if (length && (!/^\d+$/.test(length) || Number(length) > maxBytes)) throw new RangeError()
  const reader = request.body?.getReader()
  if (!reader) throw new SyntaxError()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let input = ''
  try {
    while (true) {
      const part = await reader.read()
      if (part.done) break
      bytes += part.value.byteLength
      if (bytes > maxBytes) {
        void reader.cancel().catch(() => {})
        throw new RangeError()
      }
      input += decoder.decode(part.value, { stream: true })
    }
    input += decoder.decode()
  } finally { reader.releaseLock() }
  const parsed: unknown = JSON.parse(input)
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new SyntaxError()
  return parsed as Record<string, unknown>
}

function send(message: string): Promise<boolean> {
  return new Promise(resolve => {
    const child = execFile(sendmail, ['-t'], { timeout: 8000, killSignal: 'SIGKILL', maxBuffer: 16_384 }, err => {
      if (err) console.error('[contact] Hostinger mail transport did not confirm delivery')
      resolve(!err)
    })
    child.stdin?.on('error', () => {})
    child.stdin?.end(message)
  })
}

export async function POST(request: Request) {
  if (!allowOrigin(request)) return reply(403, { error: 'Anfrage nicht erlaubt.' })
  if (request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
    return reply(415, { error: 'Bitte verwenden Sie das Kontaktformular oder schreiben Sie uns per E-Mail.' })
  }

  let form: Record<string, unknown>
  try { form = await parseBody(request) }
  catch (error) {
    return error instanceof RangeError
      ? reply(413, { error: 'Die Nachricht ist zu lang.' })
      : reply(400, { error: 'Die Anfrage konnte nicht gelesen werden.' })
  }

  const name = typeof form.name === 'string' ? form.name.trim() : ''
  const email = typeof form.email === 'string' ? form.email.trim() : ''
  const message = typeof form.message === 'string' ? form.message.trim() : ''
  if (form.website !== undefined && form.website !== '') return reply(422, { error: 'Die Nachricht konnte nicht gesendet werden.' })
  if (!name || name.length > 100 || /[\x00-\x1f\x7f]/.test(name) ||
      !message || message.length > 2000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message)) {
    return reply(400, { error: 'Bitte geben Sie Ihren Namen und eine Nachricht ein (maximal 2.000 Zeichen).' })
  }
  // Restrict Reply-To to a single mailbox; no user input goes in other headers.
  if (email.length > 254 || !/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i.test(email)) {
    return reply(400, { error: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.' })
  }

  const retry = throttle(request)
  if (retry) return reply(429, { error: 'Zu viele Anfragen. Bitte versuchen Sie es später erneut.' }, retry)

  const ref = randomUUID()
  const topic = form.topic === 'webdesign' ? 'Webdesign' : form.topic === 'automationen' ? 'Automationen' : 'Kontakt'
  const body = ['Neue Nachricht über neon-bw.de', '', 'Bereich: ' + topic, 'Name: ' + name,
    'E-Mail: ' + email, '', 'Nachricht:', message].join('\n')
  const mail = [
    'To: ' + recipient,
    'Reply-To: ' + email,
    'Date: ' + new Date().toUTCString(),
    'Message-ID: <kontakt-' + ref + '@neon-bw.de>',
    'Subject: NEON BW Kontaktformular [' + ref + ']',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    ...(Buffer.from(body).toString('base64').match(/.{1,76}/g) ?? []),
    '',
  ].join('\r\n')

  if (!await send(mail)) return reply(503, { error: 'Der Versand konnte nicht bestätigt werden.' })
  return reply(200, { success: true, reference: ref })
}
