const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { compileFunction } = require('node:vm')
const ts = require('typescript')
const js = ts.transpileModule(readFileSync(require.resolve('../components/panorama/winkel.ts'), 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText
const lib = {}
compileFunction(js, ['exports'])(lib)
const w = 360,
  h = 180
const image = new Uint8ClampedArray(w * h * 4)
for (let i = 0; i < w * h; i++) {
  const x = i % w,
    y = Math.floor(i / w)
  image.set([Math.round(x / 2), y, 40, 255], 4 * i)
}
const show = (yaw, pitch = 0, quick = false) => {
  const target = new Uint8ClampedArray(5 * 3 * 4)
  lib.sample(image, w, target, 5, 3, { yaw, pitch, zoom: 1 }, quick)
  return target
}
const near = (x, y) => assert.ok(Math.abs(x - y) <= 1.01, x + ' gegenüber ' + y)
for (const fast of [false, true]) {
  test(
    'Rundblick dreht sich nach rechts und oben, auch über die Naht (' + (fast ? 'Bewegung' : 'Stand') + ')',
    () => {
      const center = show(0, 0, fast)
      near(center[28], 90)
      near(center[29], 90)
      near(show(Math.PI / 2, 0, fast)[28], 135)
      near(show(-Math.PI / 2, 0, fast)[28], 45)
      near(show(0, Math.PI / 4, fast)[29], 45)
      near(show(0, -Math.PI / 4, fast)[29], 135)
      for (const [yaw, pitch] of [
        [0.5, 0.7],
        [0.932, -1.01],
        [Math.PI - 0.023, 0.099],
        [0.421, Math.PI / 2],
      ]) {
        const source = show(yaw, pitch, fast)
        const loop = show(yaw + 2 * Math.PI, pitch, fast)
        source.forEach((v, i) => near(v, loop[i]))
        for (let p = 0; p < 15; p++) assert.deepEqual([...source.slice(p * 4 + 2, p * 4 + 4)], [40, 255])
      }
    },
  )
}
test('Die Naht des Zylinderbilds wird von beiden Seiten interpoliert', () => {
  near(show(Math.PI)[28], 90)
  near(show(-Math.PI)[28], 90)
  assert.ok(lib.distance(1280, 720, 1.8) > lib.distance(1280, 720, 1))
})
