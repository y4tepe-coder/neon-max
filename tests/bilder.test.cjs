const test = require('node:test')
const assert = require('node:assert/strict')
const { readdirSync, statSync } = require('node:fs')
const { join } = require('node:path')
const sharp = require('sharp')
const frames = require('../components/studio/ansichten.json')

const assets = join(__dirname, '..', 'public')
const panorama = join(assets, 'raeume', 'blick')
const sources = [
  'west-innen',
  'west-kueche',
  'west-zimmer',
  'west-aussicht',
  'west-weg2',
  'west-garage',
  'rem-drinnen',
  'rem-kueche',
  'rem-schlafen',
  'rem-licht',
  'rem-terrasse',
]
test('Alle elf Panoramen liegen in zwei WebP-Varianten im Seitenverhältnis 2 zu 1 vor', async () => {
  const files = readdirSync(panorama).filter((name) => name.endsWith('.webp'))
  assert.equal(files.length, sources.length * 2)
  for (const key of sources) {
    for (const width of [2880, 5760]) {
      const file = join(panorama, key + '-' + width + '.webp')
      const info = await sharp(file).metadata()
      assert.deepEqual([info.format, info.width, info.height], ['webp', width, width / 2], file)
      assert.ok(statSync(file).size < (width === 2880 ? 800_000 : 2_650_000), file)
    }
  }
})
test('Bildbreiten der Projekte und der Beispielwebsite stimmen mit dem srcset überein', async () => {
  for (const [name, data] of Object.entries(frames)) {
    for (const [width, suffix] of Object.entries(data.sources)) {
      const file = join(assets, 'atelier', name + '-' + suffix + '.webp')
      const info = await sharp(file).metadata()
      if (data.avif) {
        const alternate = file.replace(/webp$/, 'avif')
        const avif = await sharp(alternate).metadata()
        assert.deepEqual([avif.format, avif.width, avif.height], ['heif', info.width, info.height], alternate)
      }
      assert.equal(info.format, 'webp', file)
      assert.equal(info.width, +width, file)
      assert.ok(Math.abs(info.height - (data.height * +width) / data.width) <= 1, file)
    }
  }
})

test('Die möblierten Schnitte decken alle 48 Wohnungen und beide Etagen beider Hälften exakt ab', async () => {
  const { lots } = require('../app/westpark/units.json')
  const duplex = require('../app/doppelhaus/floor.json')
  const directory = join(assets, 'raeume', 'grundmodell')
  const expected = new Map(lots.map((q) => [q.id, [q.w, q.d]]))
  for (const {
    lot,
    dimensions: [w, d],
  } of duplex) {
    for (const level of [0, 1]) expected.set(lot.id + level, [w, d + (level ? 2.461 : 5.202)])
  }
  assert.equal(expected.size, 52)
  assert.deepEqual(
    readdirSync(directory)
      .filter((f) => f.endsWith('.webp'))
      .sort(),
    Array.from(expected.keys(), (id) => id + '.webp').sort(),
  )
  for (const [id, [w, d]] of expected) {
    const file = join(directory, id + '.webp')
    const info = await sharp(file).metadata()
    assert.equal(info.format, 'webp', file)
    assert.equal(info.hasAlpha, true, file)
    // Meter alignment matches the section camera and the SVG viewBox.
    assert.equal(info.width, Math.round(126 * (w + 1.62)), file)
    assert.equal(info.height, Math.round(126 * (d + 1.62)), file)
    const { data } = await sharp(file)
      .resize(65, 110, { fit: 'fill' })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })
    const cover = data.filter((a, i) => i % 4 === 3 && a > 130).length / (data.length / 4)
    assert.ok(cover > 0.53 && cover < 0.87, id + ' Deckung ' + cover)
    assert.ok(statSync(file).size < 400000, file)
  }
})


test('Mobile Materialkarten entsprechen den Abmessungen der Texturfelder', async () => {
  const dir = join(assets, 'raeume', 'mobil')
  const maps = 'brick roof oak wood road grass earth pave bark concrete linen stone stucco grit'.split(' ')
  for (const layer of maps) {
    for (const [suffix, size] of [['',448],['-n',320]]) {
      if (suffix && !['brick','bark','grass','oak','wood','linen','stone','stucco'].includes(layer)) continue
      const name = layer + suffix + '.webp'
      const data = await sharp(join(dir,name)).metadata()
      assert.deepEqual([data.width,data.height,data.format],[size,size,'webp'],name)
    }
  }
})

test('Alle acht Motive des Bildbands bleiben klein und in beiden Formaten verfügbar', async () => {
  const band = join(assets, 'atelier', 'band')
  const keys = readdirSync(band).filter((s) => s.endsWith('-800.avif')).map((s) => s.replace('-800.avif', ''))
  assert.equal(keys.length, 8)
  assert.deepEqual(keys.sort(), [...require('../components/studio/band.json')].sort())
  let sum = 0
  for (const key of keys) {
    for (const width of [440, 800]) {
      for (const ext of ['avif', 'webp']) {
        const file = join(band, key + '-' + width + '.' + ext)
        const item = await sharp(file).metadata()
        assert.deepEqual([item.width, item.height], [width, width * 5 / 8], file)
        assert.equal(item.format, ext === 'avif' ? 'heif' : 'webp', file)
        if (ext === 'avif' && width === 800) sum += statSync(file).size
      }
    }
  }
  assert.ok(sum < 240_000, sum + ' Bytes für das Bildband')
})

test('Der Villenfilm hat passende Standbilder für Hoch- und Querformat', async () => {
  for (const [format, width] of [['hoch', 648], ['quer', 1536]]) {
    for (const ext of ['avif', 'webp']) {
      const path = join(assets, 'atelier', 'film', 'obstgarten-' + format + '.' + ext)
      const meta = await sharp(path).metadata()
      assert.deepEqual([meta.width, meta.height], [width, 864], path)
      assert.ok(statSync(path).size < (ext === 'avif' ? 85_000 : 150_000))
    }
  }
})
