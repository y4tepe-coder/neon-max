// node --test tests/form-delivery.test.cjs
// Test real route handlers with an allowlisted module loader. No environment
// secrets, sockets, child processes, real providers or customer data are used.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const smtp = { SMTP_HOST: 'mail.example.test', SMTP_USER: 'team@example.test', SMTP_PASS: 'fixture' }
const resend = { RESEND_API_KEY: 're_fixture' }
const website = 'https://neon-bw.de'
const valid = { name: '  Testbüro  ', email: 'alex+test@example.test', message: '  Hallo Yasin!\nWir möchten einen Termin.  ', topic: 'webdesign', website: '' }
const nfc = { company: 'Testbüro', contactName: 'Alex Test', role: 'Inhaberin', phone: '+12025550144', email: 'team@example.test', website: 'example.test', whatsapp: false, location: 'Stuttgart', bio: 'Ein Testunternehmen.', accent: 'lime', packageSize: '5', inquiryName: 'Alex Test', inquiryEmail: 'alex@example.test', consent: true, companyWebsite: '' }
const templates = new Map()
function sandbox(route = 'contact', env = smtp, fail = false) {
  const calls = []
  const accepted = m => ({ accepted: [m.to], rejected: [] })
  const transports = {
    'next/server': require('next/server'),
    'node:crypto': require('node:crypto'), 'node:net': require('node:net'),
    nodemailer: { createTransport: settings => ({ sendMail: async m => {
      calls.push({ kind: 'smtp', m, settings })
      return fail ? { accepted: [], rejected: [m.to] } : accepted(m)
    } }) },
    resend: { Resend: class { emails = { send: async (m, settings) => {
      calls.push({ kind: 'resend', m, settings })
      return fail ? { error: { name: 'test-rejection' } } : { data: { id: 'fixture' } }
    } } } },
    'node:child_process': { execFile: (binary, args, options, done) => {
      const delivery = { kind: 'hostinger', binary, args, m: '' }
      calls.push(delivery)
      return { stdin: { on() {}, end(m) { delivery.m = m; done(fail ? new Error('test-rejection') : null) } } }
    } },
  }
  if (!templates.has(route)) {
    const source = fs.readFileSync(path.join(__dirname, '../app/api', route, 'route.ts'), 'utf8')
    const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, target: ts.ScriptTarget.ES2022 } })
    templates.set(route, new Function('require', 'exports', 'process', 'console', outputText))
  }
  const routeExports = {}
  templates.get(route)(name => { assert.ok(Object.hasOwn(transports, name), 'Unexpected dependency ' + name); return transports[name] }, routeExports, { env: { NODE_ENV: 'production', ...env } }, { error() {} })
  return { ...routeExports, calls }
}
function request(form, { origin = website, target = website, headers = {}, type = 'application/json', raw } = {}) {
  return new Request(target + '/api/contact', { method: 'POST', headers: { origin, 'content-type': type, ...headers }, body: raw ?? JSON.stringify(form) })
}
for (const [label, extras] of [['Webdesign', {}], ['Projektwebsite mit Wohnungsfinder', { topic: 'projekt' }], ['Kontakt', { topic: 'kontakt' }], ['3D-Visualisierung', { topic: '3d' }]]) {
  test('Kontakt über SMTP, Betreff und Antwortadresse: ' + label, async () => {
    const { POST, calls } = sandbox()
    const res = await POST(request({ ...valid, ...extras }))
    assert.equal(res.status, 200)
    const data = await res.json()
    assert.equal(data.success, true)
    assert.match(data.reference, /^[0-9a-f-]{36}$/)
    assert.equal(calls.length, 1)
    const [{ m }] = calls
    assert.equal(m.replyTo, valid.email)
    assert.match(m.text, new RegExp('Bereich: ' + label))
    assert.ok(m.text.includes('Name: Testbüro\n'))
    assert.ok(m.text.endsWith(valid.message.trim()))
    assert.match(m.subject, new RegExp(data.reference))
    assert.equal(res.headers.get('cache-control'), 'no-store')
  })
}
for (const [name, form, options, status] of [
  ['leerer Name', { ...valid, name: '  ' }, {}, 400],
  ['leere Nachricht', { ...valid, message: '  ' }, {}, 400],
  ['E-Mail ohne Domain', { ...valid, email: 'anna@' }, {}, 400],
  ['Nachricht über 2.000 Zeichen', { ...valid, message: 'a'.repeat(2001) }, {}, 400],
  ['zu großer Request', { ...valid, message: 'a'.repeat(13000) }, {}, 413],
  ['unlesbare Daten', null, { raw: 'kein JSON' }, 400],
  ['falsches Format', valid, { type: 'text/plain' }, 415],
  ['fremder Ursprung', valid, { origin: 'https://example.test' }, 403],
  ['lokaler Ursprung an öffentlichem Ziel', valid, { origin: 'http://localhost:3000' }, 403],
  ['verschiedene Vorschauports', valid, { origin: 'http://localhost:3001', target: 'http://localhost:3000' }, 403],
  ['ungültiger Port', valid, { origin: 'http://localhost:99999', target: 'http://localhost:3000' }, 403],
]) {
  test('Kontakt validiert vor Versand: ' + name, async () => {
    const { POST, calls } = sandbox()
    const res = await POST(request(form, options))
    assert.equal(res.status, status)
    assert.equal(calls.length, 0)
    assert.equal(typeof (await res.json()).error, 'string')
  })
}
for (const host of ['http://127.0.0.1:3186', 'http://localhost:3186', 'http://[::1]:3186']) {
  test('Eigene lokale Produktionsvorschau ' + host, async () => {
    const { POST } = sandbox()
    assert.equal((await POST(request(valid, { origin: host, target: host }))).status, 200)
  })
}
test('Next normalisiert Loopback-Hostnamen', async () => {
  const { POST } = sandbox()
  assert.equal((await POST(request(valid, { origin: 'http://127.0.0.1:3186', target: 'http://localhost:3186', headers: { host: '127.0.0.1:3186' } }))).status, 200)
})
for (const [label, env] of [['smtp', smtp], ['resend', resend], ['hostinger', {}]]) {
  for (const fail of [false, true]) {
    test('Kontakttransport ' + label + (fail ? ' verweigert Annahme' : ' bestätigt Annahme'), async () => {
      const { POST, calls } = sandbox('contact', env, fail)
      const res = await POST(request(valid))
      assert.equal(res.status, fail ? 503 : 200)
      assert.equal(calls.length, 1)
      assert.equal(calls[0].kind, label)
      if (label === 'hostinger') {
        assert.match(calls[0].m, /Reply-To: alex\+test@example\.test/)
        const body = Buffer.from(calls[0].m.split('\r\n\r\n')[1], 'base64').toString('utf8')
        assert.ok(body.includes(valid.message.trim()))
      }
    })
  }
}
test('Nach mehreren Nachrichten derselben Sitzung wird eine Pause angegeben', async () => {
  const { POST, calls } = sandbox()
  for (let i = 0; i < 5; i++) assert.equal((await POST(request(valid))).status, 200)
  const res = await POST(request(valid))
  assert.equal(res.status, 429)
  assert.ok(Number(res.headers.get('retry-after')) > 0)
  assert.equal(calls.length, 5)
})
for (const [label, env] of [['smtp', smtp], ['resend', resend]]) {
  test('NFC-Profilanfrage mit ' + label, async () => {
    const { POST, calls } = sandbox('nfc-anfragen', env)
    const res = await POST(request(nfc))
    assert.equal(res.status, 200)
    assert.equal((await res.json()).success, true)
    assert.equal(calls.length, 1)
    assert.equal(calls[0].m.replyTo, nfc.inquiryEmail)
    assert.ok(calls[0].m.text.includes('Testbüro'))
  })
}
test('NFC lehnt fehlende Einwilligung ohne Versand ab', async () => {
  const { POST, calls } = sandbox('nfc-anfragen')
  assert.equal((await POST(request({ ...nfc, consent: false }))).status, 400)
  assert.equal(calls.length, 0)
})
test('NFC löst bei unklarem Providerstatus keinen zweiten Versand aus', async () => {
  const { POST, calls } = sandbox('nfc-anfragen', { ...resend, ...smtp }, true)
  assert.equal((await POST(request(nfc))).status, 503)
  assert.equal(calls.length, 1)
})
test('Die alte Website-Check-Route verarbeitet keine Kundendaten mehr', async () => {
  const { GET, POST, calls } = sandbox('leads', {})
  for (const handler of [GET, POST]) {
    const result = handler()
    assert.equal(result.status, 410)
    assert.equal((await result.json()).kontakt, '/kontakt')
  }
  assert.equal(calls.length, 0)
})
for (const [route, body] of [['contact', { ...valid, topic: '3d' }], ['nfc-anfragen', nfc]]) {
  test('Lokale Vorschau validiert ohne Mailversand · ' + route, async () => {
    const { POST, calls } = sandbox(route, { ...smtp, ...resend, NEXT_PUBLIC_NEON_PREVIEW: '1' })
    const res = await POST(request(body))
    assert.equal(res.status, 200)
    const data = await res.json()
    assert.equal(data.preview, true)
    assert.equal(data.success, true)
    if (route === 'contact') assert.equal(data.topic, '3D-Visualisierung')
    const invalid = await POST(request({}))
    assert.ok(invalid.status >= 400)
    assert.equal(calls.length, 0)
  })
}
test('Projektdaten zur Anfrage hinzufügen und Eingabefehler lokal ablehnen',async()=>{
 const {POST,calls}=sandbox()
 const form={...valid,topic:'projekt',project:{art:'Mehrfamilienhaus',anzahl:'12',plaene:'Bemaßte Grundrisse',leistungen:['3D-Rundgang','Projektwebsite']}}
 const response=await POST(request(form))
 assert.equal(response.status,200)
 for(const needle of ['Projektart: Mehrfamilienhaus', 'Wohneinheiten: 12','Unterlagen: Bemaßte Grundrisse','Leistungen: 3D-Rundgang, Projektwebsite'])assert.ok(calls[0].m.text.includes(needle))
 for(const invalid of [{art:'Test\nText'},{anzahl:'0'},{anzahl:'1.5'},{leistungen:[{}]}]){
  assert.equal((await POST(request({...form,project:invalid}))).status,400)
 }
 assert.equal(calls.length,1)
})
