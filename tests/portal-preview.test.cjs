// Exercise the original portal view and the preview in memory, without any real storage or transport.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const root = path.join(__dirname, '../app/kunden')
const folder = path.join(root, fs.readdirSync(root).find(k => fs.existsSync(path.join(root, k, 'route.ts'))))
const compiled = new Map()
function load(name, env, deps) {
  const exports = {}
  if (!compiled.has(name)) {
    const source = fs.readFileSync(path.join(folder, name + '.ts'), 'utf8')
    const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
    compiled.set(name, new Function('require', 'exports', 'process', js))
  }
  compiled.get(name)(key => {
    assert.ok(Object.hasOwn(deps, key), 'Unerwartete Abhängigkeit ' + key)
    return deps[key]
  }, exports, { env })
  return exports
}

function portal(preview) {
  const env = { NEXT_PUBLIC_NEON_PREVIEW: preview ? '1' : '0' }
  const calls = []
  const dependencies = {
    'node:crypto': require('node:crypto'),
    './upload': {
      probeStorage: async () => { calls.push('Speichertest') },
      readForm: async () => { calls.push('Formulardaten') },
      saveSubmission: async () => { calls.push('Schreiben') },
    },
    './notify': {
      notificationReady: async () => { calls.push('Mailprüfung') },
      notifyAfterReceipt: async () => { calls.push('Benachrichtigung') },
    },
  }
  dependencies['./limits'] = load('limits', env, dependencies)
  dependencies['./form'] = load('form', env, dependencies)
  const route = load('route', env, dependencies)
  return { route, calls }
}
const target = 'http://127.0.0.1:4179/kundenportal'

for (const ext of ['', '?nachreichen=1']) {
  test('Kundenportal · nur lokale Auswahl ' + (ext ? 'für Nachträge' : 'im Hauptformular'), async () => {
    const { route, calls } = portal(true)
    const response = await route.GET(new Request(target + ext))
    const text = await response.text()
    assert.equal(response.status, 200)
    assert.match(response.headers.get('content-security-policy'), /form-action 'none'/)
    assert.match(text, /Lokale Vorschau/)
    assert.match(text, /type="file"/)
    assert.doesNotMatch(text, /<form|type="submit"|mailto:|name="submission"/)
    assert.deepEqual(calls, [])
  })
}
test('Kundenportal · Prüfung und POST berühren weder Ablage noch Nachrichtendienst', async () => {
  const { route, calls } = portal(true)
  assert.equal((await route.HEAD()).status, 200)
  assert.match(await (await route.GET(new Request(target + '?status=eingang'))).text(), /deaktiviert/)
  const refused = await route.POST(new Request(target, { method: 'POST' }))
  assert.equal(refused.status, 405)
  assert.equal(refused.headers.get('allow'), 'GET, HEAD')
  assert.deepEqual(calls, [])
})
test('Beide regulären Ansichten behalten die bestehende Formularfunktion', async () => {
  const { route, calls } = portal(false)
  for (const ext of ['', '?nachreichen=1']) {
    const response = await route.GET(new Request(target + ext))
    const text = await response.text()
    assert.match(response.headers.get('content-security-policy'), /form-action 'self'/)
    assert.match(text, /<form method="post"/)
    assert.match(text, /type="submit"/)
    assert.match(text, /name="submission"/)
    assert.doesNotMatch(text, /Lokale Vorschau/)
  }
  assert.deepEqual(calls, ['Speichertest'])
})
