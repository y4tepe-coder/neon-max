import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { isIP } from 'node:net'
import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { Resend } from 'resend'

export const runtime = 'nodejs'

// Shared hosting provides hsendmail. The VPS container uses its configured mail provider.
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
  // The local production preview must be able to submit to its own port, too.
  const loopback = /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/
  const target = new URL(request.url)
  if (!loopback.test(origin) || !loopback.test(target.origin)) return false
  let localOrigin: URL
  try { localOrigin = new URL(origin) } catch { return false }
  // Next sometimes normalises 127.0.0.1 to localhost in request.url. In that case
  // also require the actual Host header to match the browser's origin.
  return origin === target.origin || (
    localOrigin.protocol === target.protocol && localOrigin.port === target.port &&
    request.headers.get('host') === localOrigin.host
  )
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

function sendViaHostinger(message: string): Promise<boolean> {
  return new Promise(resolve => {
    const child = execFile(sendmail, ['-t'], { timeout: 8000, killSignal: 'SIGKILL', maxBuffer: 16_384 }, err => {
      if (err) console.error('[contact] Hostinger mail transport did not confirm delivery')
      resolve(!err)
    })
    child.stdin?.on('error', () => {})
    child.stdin?.end(message)
  })
}

async function deliver(ref: string, replyTo: string, body: string): Promise<boolean> {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, RESEND_API_KEY } = process.env
  const subject = 'NEON BW Kontaktformular [' + ref + ']'
  const messageId = '<kontakt-' + ref + '@neon-bw.de>'

  // Select a transport BEFORE submitting. An ambiguous timeout must not trigger a second send.
  try {
    if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
      const port = Number(process.env.SMTP_PORT || '587')
      if (!Number.isInteger(port) || port < 1 || port > 65535) return false
      const smtp = nodemailer.createTransport({
        host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 8000,
      })
      const result = await smtp.sendMail({
        from: { name: 'NEON BW', address: SMTP_USER }, to: recipient, replyTo, subject,
        text: body, messageId, disableFileAccess: true, disableUrlAccess: true,
      })
      return result.accepted.length === 1 && result.rejected.length === 0
    }

    if (RESEND_API_KEY) {
      const { data, error } = await new Resend(RESEND_API_KEY).emails.send({
        from: process.env.CONTACT_FROM_EMAIL?.trim() || 'NEON BW <onboarding@resend.dev>',
        to: recipient, replyTo, subject, text: body,
      }, { idempotencyKey: 'kontakt-' + ref })
      return !error && Boolean(data?.id)
    }

    const mail = [
      'To: ' + recipient,
      'Reply-To: ' + replyTo,
      'Date: ' + new Date().toUTCString(),
      'Message-ID: ' + messageId,
      'Subject: ' + subject,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      ...(Buffer.from(body).toString('base64').match(/.{1,76}/g) ?? []),
      '',
    ].join('\r\n')
    return await sendViaHostinger(mail)
  } catch {
    console.error('[contact] Mail transport did not confirm acceptance')
    return false
  }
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

  const details:string[]=[]
  if((form.topic==='3d'||form.topic==='projekt')&&form.project!==undefined){
    const project=form.project as Record<string,unknown>
    const error=()=>reply(400,{error:'Bitte prüfen Sie Ihre Projektdaten.'})
    if(typeof project!=='object'||!project||Array.isArray(project))return error()
    const {art,anzahl,plaene,leistungen}=project
    const clean=(value:unknown):value is string=>typeof value==='string'&&value.length<=90&&!/[\x00-\x1f\x7f]/.test(value)
    if(art){if(!clean(art))return error();details.push('Projektart: '+art)}
    if(anzahl){
     if(!clean(anzahl)||!/^\d{1,5}$/.test(anzahl)||Number(anzahl)<1||Number(anzahl)>10000)return error()
     details.push('Wohneinheiten: '+anzahl)
    }
    if(plaene){if(!clean(plaene))return error();details.push('Unterlagen: '+plaene)}
    if(leistungen!==undefined){
     if(!Array.isArray(leistungen)||leistungen.length>6||!leistungen.every(clean))return error()
     if(leistungen.length)details.push('Leistungen: '+leistungen.join(', '))
    }
  }
  const retry = throttle(request)
  if (retry) return reply(429, { error: 'Zu viele Anfragen. Bitte versuchen Sie es später erneut.' }, retry)

  const ref = randomUUID()
  const topic = form.topic === 'webdesign' ? 'Webdesign' : form.topic === 'projekt' ? 'Projektwebsite mit Wohnungsfinder' : form.topic === '3d' ? '3D-Visualisierung' : 'Kontakt'
  const body = ['Neue Nachricht über neon-bw.de', '', 'Bereich: ' + topic, 'Name: ' + name,
    'E-Mail: ' + email, ...details, '', 'Nachricht:', message].join('\n')
  if (process.env.NEXT_PUBLIC_NEON_PREVIEW === '1') {
    return reply(200, { success: true, preview: true, topic })
  }
  if (!await deliver(ref, email, body)) return reply(503, { error: 'Der Versand konnte nicht bestätigt werden.' })
  return reply(200, { success: true, reference: ref })
}
