const test = require('node:test')
const assert = require('node:assert/strict')
const { openSync, readSync, fstatSync, closeSync, readFileSync } = require('node:fs')
const { join } = require('node:path')

// Search only the MP4 container headers. Never read the video payload into test memory.
function film(file) {
  const fd = openSync(file, 'r')
  const header = Buffer.alloc(40)
  const boxes = []
  let seconds
  try {
    const total = fstatSync(fd).size
    let pos = 0
    while (pos < total) {
      assert.equal(readSync(fd, header, 0, 8, pos), 8)
      const length = header.readUInt32BE(0)
      const type = header.toString('ascii', 4, 8)
      assert.ok(length >= 8 && pos + length <= total, file + ' / ' + type)
      boxes.push(type)
      if (type === 'moov') {
        assert.equal(readSync(fd, header, 0, 40, pos + 8), 40)
        assert.equal(header.toString('ascii', 4, 8), 'mvhd')
        const v = header[8]
        assert.ok(v === 0 || v === 1)
        const timescale = header.readUInt32BE(v ? 28 : 20)
        const duration = v ? Number(header.readBigUInt64BE(32)) : header.readUInt32BE(24)
        seconds = duration / timescale
      }
      pos += length
    }
    assert.equal(pos, total)
    assert.equal(boxes[0], 'ftyp')
    assert.ok(boxes.includes('moov') && boxes.includes('mdat'))
    assert.ok(boxes.indexOf('moov') < boxes.indexOf('mdat'), 'Film muss direkt abspielbar sein')
    return seconds
  } finally {
    closeSync(fd)
  }
}

function time(s) {
  const [h, m, v] = s.split(':').map(Number)
  return h * 3600 + m * 60 + v
}

for (const [file, duration, count] of [
  ['raum/launch', 48, 10],
  ['raeume/westpark', 24, 8],
  ['raeume/doppelhaus', 20, 8],
]) {
  test(file + ' hat die passende Laufzeit, Faststart und zeitlich abgestimmte Untertitel', () => {
    const stem = join(__dirname, '..', 'public', file)
    assert.equal(film(stem + '.mp4'), duration)
    const [title, ...cues] = readFileSync(stem + '.vtt', 'utf8')
      .trim()
      .split(/\r?\n\r?\n+/)
    assert.equal(title, 'WEBVTT')
    assert.equal(cues.length, count)
    let last = 0
    for (const cue of cues) {
      const [interval, ...lines] = cue.split(/\r?\n/)
      const m = interval.match(/^(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})(?: .*)?$/)
      assert.ok(m, interval)
      // Untertitel lassen die Bedienelemente am unteren Bildrand frei.
      if (file.startsWith('raeume/')) assert.match(interval, / line:8% align:center$/)
      const start = time(m[1]),
        end = time(m[2])
      assert.ok(last <= start && start < end && end <= duration, interval)
      assert.ok(lines.join(' ').trim().length > 0)
      last = end
    }
  })
}

test('Der Scrollfilm lädt in beiden Ausrichtungen mit Faststart und derselben Zeitskala', () => {
  for (const [format, maxBytes] of [['hoch', 1_500_000], ['quer', 3_600_000]]) {
    const path = join(__dirname, '..', 'public', 'atelier', 'film', 'obstgarten-' + format + '.mp4')
    assert.equal(film(path), 7.5)
    assert.ok(require('node:fs').statSync(path).size < maxBytes)
  }
})
