const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync, statSync } = require('node:fs')
const path = require('node:path')
const { gunzipSync } = require('node:zlib')
const { lots, houses } = require('../app/westpark/units.json')
const plans = require('../app/westpark/floor.json')
const pair = require('../app/doppelhaus/floor.json')
const file = (name) => path.join(__dirname, '../public/raeume', name)
const block = (name) => gunzipSync(readFileSync(file(name + '.bin')))
const model = (name) => JSON.parse(block(name))

test('Wohnungsfinder und Raumgeometrie verwenden dieselben 48 Einheiten', () => {
  const campus = model('west')
  assert.deepEqual(campus.lots, lots)
  assert.deepEqual(campus.tracks, houses)
  assert.equal(lots.length, 48)
  assert.equal(new Set(lots.map((u) => u.id)).size, 48)
  assert.deepEqual(
    houses.map((h) => h.id),
    ['A', 'B', 'C'],
  )
  assert.deepEqual(
    [0, 1, 2].map((s) => lots.filter((u) => u.state === s).length),
    [26, 11, 11],
  )
  for (const h of houses) {
    for (let level = 0; level < 4; level++) {
      const units = lots.filter((u) => u.id[0] === h.id && u.floor === level)
      assert.deepEqual(
        units.map((u) => u.rooms),
        [2, 3, 3, 4],
      )
      for (const u of units) {
        assert.equal(u.id, h.id + '.' + String(1 + level * 4 + u.bay).padStart(2, '0'))
        assert.ok(campus.blocks['proxy/' + u.id], u.id)
        assert.ok(
          u.center.every(Number.isFinite) && u.anchor.every(Number.isFinite) && u.look.every(Number.isFinite),
        )
        assert.equal(u.y, u.start[1])
        assert.equal(Math.abs(u.flip), 1)
        assert.ok(u.log[1] > u.log[0] && u.area > 50)
        assert.ok(u.skin >= 0 && u.skin < 4 && Number.isInteger(u.skin))
      }
    }
  }
  assert.ok(campus.spots.some((p) => p.key === 'garage' && p.eye[1] < 0))
  assert.ok(campus.spots.some((p) => p.key === 'garden'))
  assert.ok(campus.walk.some((entry) => entry[0] === 'ramp'))
  assert.ok(statSync(file('west.bin')).size < 600000)
})
test('Die vier Wohnungstypen und vier Ausstattungen passen zum interaktiven Grundriss', () => {
  const table = new Map()
  for (const { bay, skin } of lots) {
    const key = 'raum-' + bay + '-' + skin
    if (table.has(key)) continue
    const unit = model(key)
    table.set(key, unit)
    assert.equal(unit.bay, bay)
    assert.equal(unit.style, skin)
    for (const [property, expected] of Object.entries(plans[bay]))
      assert.deepEqual(unit[property], expected, key + ' ' + property)
    const stops = new Set(unit.spots.map((p) => p.key))
    for (const stop of ['entry', 'cook', 'live', 'sleep', 'outside', 'bath']) assert.ok(stops.has(stop))
    for (const room of unit.tours) assert.ok(stops.has(room.key), key + ' ' + room.key)
  }
  assert.equal(table.size, 16)
  const n = lots.reduce((sum, u) => sum + table.get('raum-' + u.bay + '-' + u.skin).spots.length, 0)
  assert.equal(n, 336)
})
test('Jede Wohnung hat ein eigenes Blatt zum Herunterladen', () => {
  for (const unit of lots) {
    const bytes = readFileSync(path.join(__dirname, '../medien/grundriss/Westpark-' + unit.id + '.pdf'))
    assert.equal(bytes.subarray(0, 5).toString(), '%PDF-')
    assert.match(bytes.subarray(-30).toString(), /%%EOF/)
    assert.ok(bytes.length < 350000)
  }
})
test('Zwei Haushälften mit zwei Geschossen und eigenem Garten', () => {
  const site = model('doppel')
  assert.deepEqual(
    pair.map((a) => a.lot),
    site.lots,
  )
  assert.equal(pair.length, 2)
  assert.deepEqual(
    pair.map((q) => q.lot.flip),
    [-1, 1],
  )
  for (const { lot, spots, openings, tours } of pair) {
    assert.equal(lot.area, 155)
    assert.equal(lot.rooms, 5)
    assert.equal(openings.length, 2)
    assert.ok(openings[0].entrance)
    assert.equal(openings[1].entrance, null)
    assert.deepEqual(new Set(spots.map((p) => p.floor)), new Set([0, 1]))
    const stops = new Set(spots.map((s) => s.key))
    for (const room of tours) assert.ok(stops.has(lot.id + '-' + room.key), room.key)
    for (const code of ['deck', 'balcony', 'stairs', 'landing']) assert.ok(stops.has(lot.id + '-' + code))
  }
  assert.ok(statSync(file('doppel.bin')).size < 500000)
})
test('Die vorberechneten Lichtfelder passen auch in eine WebGL-2-Textur mit Kantenlänge 256', () => {
  for (let i = 0; i < 6; i++) {
    const data = block('licht-' + i)
    const shape = [12, 16, 20].map((k) => data.readUInt32LE(k))
    assert.ok(shape.every((side) => side > 0 && side <= 256))
    const count = shape.reduce((x, y) => x * y, 1)
    // Indoor probes stack RGB and three signed daylight components in Z.
    // The parking level only uses the original irradiance texture.
    const indoor = i !== 5
    assert.ok(shape[2] * (indoor ? 2 : 1) <= 256, 'Tatsächliche GPU-Tiefe')
    assert.equal(data.readUInt32LE(24), i < 4 ? 7 : i === 4 ? 6 : 3)
    const channels = indoor ? 6 : 3
    assert.equal(data.length, 28 + count * channels)
    for (let k = 0; k < channels; k++) {
      const start = 28 + k * count
      const field = data.subarray(start, start + count)
      assert.ok(field.some((v) => v > 0))
      assert.ok(field.every((v) => v <= (k < 3 ? 63 : 31)))
      if (k >= 3) assert.ok(new Set(field).size > 4, 'Richtungsfeld ohne Variation')
    }
  }
})
