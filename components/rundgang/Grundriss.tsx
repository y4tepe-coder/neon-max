import { useId, useState, type RefObject } from 'react'
import type { Plan, Wohnung, Raum } from './typen'
import s from './Grundriss.module.css'

type Props = {
  plan: Plan
  unit?: Wohnung
  level?: number
  marker?: RefObject<SVGGElement>
  current?: string
  navigate?: (key: string) => void
  compact?: boolean
  furnished?: boolean
  fallback?: () => void
}

function Moebel({ box }: { box: (string | number)[] }) {
  const [x, , z, w, d, a, key] = box as [number, number, number, number, number, number, string]
  const fill = key === 'wall' ? '#383c35' : key === 'bed' || key === 'sofa' ? '#fffefa' : '#ddd6c9'
  const transform = 'translate(' + x + ' ' + z + ') rotate(' + (-a * 180) / Math.PI + ')'
  const item = { x: -w / 2, y: -d / 2, width: w, height: d }
  return (
    <g transform={transform}>
      {key === 'wall' ? (
        <rect {...item} fill={fill} stroke={fill} strokeWidth=".025" />
      ) : key === 'door' ? (
        <g stroke="#827967" strokeWidth=".028">
          <path d={`M${-w / 2} -.084v.168 M${w / 2} -.084v.168`} strokeWidth=".053" />
          <path d={`M${-w / 2} -.043h${w}M${-w / 2} .043h${w}`} strokeDasharray=".09 .041" />
        </g>
      ) : key === 'round' || key === 'plant' ? (
        <ellipse cx={0} cy={0} rx={w * 0.5} ry={d * 0.5} fill={key === 'plant' ? '#bac6a2' : fill} />
      ) : (
        <>
          <rect {...item} rx={key === 'wc' || key === 'sink' ? 0.18 : 0.044} fill={fill} />
          {key === 'stair' && (
            <>
              {Array.from({ length: 18 }, (_, i) => (
                <path key={i} d={`M${-w / 2} ${d * ((i + 1) / 19 - 0.5)}h${w}`} />
              ))}
              <path
                d={`M0 ${-d * 0.38}v${d * 0.76}m-.18 -.32l.18 .32.18-.32`}
                stroke="#564f40"
                strokeWidth=".042"
              />
            </>
          )}
          {key === 'desk' && (
            <path d={`M${-w * 0.165} -.123h${w * 0.33}`} stroke="#847964" strokeWidth=".052" />
          )}
          {key === 'chair' && <path d={`M${-w * 0.42} .136Q0 .289 ${w * 0.42} .136`} strokeWidth=".042" />}
          {key === 'sink' &&
            (w > 1.8 ? [-0.24, 0.24] : [0]).map((v) => (
              <ellipse key={v} cx={w * v} cy={0.04} rx={0.274} ry={0.192} fill="#fbfaf6" />
            ))}
          {key === 'tub' && (
            <rect
              x={-w / 2 + 0.07}
              y={-d / 2 + 0.07}
              width={w - 0.14}
              height={d - 0.14}
              rx=".33"
              fill="#fbfaf6"
            />
          )}
          {key === 'case' && <path d={`M${-w * 0.462} ${d / 2 - 0.045}h${w * 0.924}`} stroke="#aea592" />}
          {key === 'bed' && (
            <>
              <path d={'M' + -w / 2 + ' ' + d * 0.224 + 'h' + w} />
              {(w < 1.3 ? [0] : [-1, 1]).map((i) => (
                <rect
                  key={i}
                  x={i * 0.224 * w - w * (w < 1.3 ? 0.31 : 0.183)}
                  y={d * 0.277}
                  width={w * (w < 1.3 ? 0.62 : 0.366)}
                  height={0.29}
                  rx={0.076}
                  fill="#faf7ee"
                />
              ))}
            </>
          )}
          {key === 'shower' && (
            <path
              d={
                'M' +
                -w / 2 +
                ' ' +
                -d / 2 +
                'l' +
                w +
                ' ' +
                d +
                ' M' +
                w / 2 +
                ' ' +
                -d / 2 +
                'l' +
                -w +
                ' ' +
                d
              }
            />
          )}
          {key === 'sofa' && (
            <rect
              x={-w / 2 + 0.16}
              y={-d / 2 + 0.04}
              width={w - 0.32}
              height={d * 0.71}
              rx={0.07}
              fill="#f2efe8"
            />
          )}
        </>
      )}
    </g>
  )
}

// All coordinates are in unmirrored plan metres. Move only the label, never
// the true camera position or the room's clickable outline. No layout reads.
export function keepLabelsClear(marker: SVGGElement, x: number, z: number) {
  marker.parentElement?.querySelectorAll<SVGGElement>('[data-pin]').forEach((label) => {
    const [cx, cz, halfWidth, halfHeight, top, bottom] = label.dataset.pin!.split(' ').map(Number)
    const gap = halfHeight + 0.36
    let offset = 0
    if (Math.abs(x - cx) < halfWidth + 0.36 && Math.abs(z - cz) < gap) {
      const low = top + halfHeight + 0.04
      const high = bottom - halfHeight - 0.04
      const above = z - gap
      const below = z + gap
      const up = above >= low && (z >= cz || below > high)
      const target = up ? above : below <= high ? below : z - low > high - z ? low : high
      offset = target - cz
    }
    const shift = 'translate(0 ' + offset + ')'
    const content = label.firstElementChild
    if (content && content.getAttribute('transform') !== shift) content.setAttribute('transform', shift)
  })
}

export default function Grundriss({
  plan,
  unit,
  level = 0,
  marker,
  current,
  navigate,
  compact = false,
  furnished = false,
  fallback,
}: Props) {
  const [w, d, h] = plan.dimensions
  const double = !!plan.lot
  const windows = plan.openings?.[level]
  const top = double ? (level ? -2.461 : -5.202) : 0
  const viewH = d - top
  const tours = plan.tours.filter((r) => !double || Math.floor(r.y / h) === level)
  const shapes = [...plan.ground, ...(unit?.terrace ?? [])]
    .filter((v) => !double || Math.round(Number(v[1]) / h) === level)
    .sort((a, b) => Number(a[6] === 'stair') - Number(b[6] === 'stair'))
  const ink = useId().replace(/:/g, '')
  const source = unit?.id ?? (plan.lot?.id ? plan.lot.id + level : '')
  const layer = furnished && source ? '/raeume/grundmodell/' + source + '.webp' : ''
  const [loaded, setLoaded] = useState('')
  const rendered = Boolean(layer && layer === loaded)
  const name = double
    ? 'Haus ' + plan.lot?.id + ' · ' + (level ? 'Obergeschoss' : 'Erdgeschoss')
    : 'Wohnung ' + unit?.id
  const point = (r: Raum) => (double ? plan.lot?.id + '-' + r.key : r.key)
  const flip = (unit || plan.lot)?.flip === -1
  const transform = flip ? 'translate(' + w + ' 0) scale(-1 1)' : undefined
  const l = unit?.log[0] || 0,
    r = unit?.log[1] || 0
  const outside = tours.find((t) => t.key === 'outside' || t.key === 'deck' || t.key === 'balcony')
  const outline = (q: Raum) =>
    [[q.x, q.z, q.w, q.d], ...(q.extend || [])]
      .map(([x, y, width, depth]) => `M${x} ${y}h${width}v${depth}h-${width}Z`)
      .join(' ')
  const showKey = (key: string) => {
    if (navigate) navigate(key)
  }
  return (
    <svg
      role={navigate ? 'group' : 'img'}
      aria-label={'Grundriss ' + name}
      className={s.plan}
      viewBox={(rendered
        ? [-0.52, top - 0.53, w + (double ? 1.15 : 1.04), viewH + 1.06]
        : [-0.45, top - 0.41, w + 0.9, viewH + 0.9]
      ).join(' ')}
    >
      <defs>
        <pattern id={ink} width=".193" height=".193" patternUnits="userSpaceOnUse">
          <rect width=".193" height=".193" fill="#dbd8ce" />
          <path d="M0 0 H.193" stroke="#bbb5a6" strokeWidth=".021" />
        </pattern>
      </defs>
      <g transform={transform}>
        {/* The section and the clickable paths use the same metre grid. Keep the
            line drawing in place until the requested WebP is decoded. */}
        {layer && (
          <image
            key={layer}
            href={layer}
            x={-0.81}
            y={top - 0.81}
            width={w + 1.62}
            height={viewH + 1.62}
            preserveAspectRatio="none"
            onLoad={() => setLoaded(layer)}
            onError={() => {
              setLoaded('')
              fallback?.()
            }}
            aria-hidden="true"
            pointerEvents="none"
          />
        )}
        <g display={rendered ? 'none' : undefined}>
          <rect x={0} y={0} width={w} height={d} fill="#f6f2e9" />
          {tours.map((q) => (
            <path
              key={q.key}
              d={outline(q)}
              fill={
                current === point(q)
                  ? '#dfecb6'
                  : outside === q
                    ? 'url(#' + ink + ')'
                    : q.key === 'bath' || q.key === 'wc'
                      ? '#e3e7e4'
                      : 'none'
              }
            />
          ))}
          <rect
            x={-0.067}
            y={-0.067}
            width={w + 0.134}
            height={d + 0.134}
            strokeWidth=".202"
            fill="none"
            stroke="#383c35"
          />
          <g stroke="#393e36" fill="#fbf9f4" strokeWidth=".043">
            {unit ? (
              <>
                {unit.windows.map(([x, size]) => (
                  <rect key={x} x={x - size / 2} y={-0.181} width={size} height={0.232} />
                ))}
                {unit.side.map(([z, size]) => (
                  <rect key={z} x={w - 0.05} y={z - size / 2} width={0.231} height={size} />
                ))}
                <rect x={unit.entry - 0.508} y={d - 0.072} width={1.016} height={0.295} stroke="none" />
                <path
                  fill="none"
                  d={'M' + (unit.entry - 0.505) + ' ' + d + ' v-1.01 a1.01 1.01 0 0 1 1.01 1.01'}
                />
                <g transform={unit.front ? undefined : 'translate(' + w + ' 0) rotate(90)'}>
                  <rect x={l} y={-0.183} width={r - l} height={0.248} fill="#eae6da" />
                  <rect x={l} y={1.87} width={r - l} height={0.125} />
                  <rect
                    x={l + (r - l) / 3 + 0.052}
                    y={1.84}
                    width={(r - l) / 3 - 0.104}
                    height={0.193}
                    stroke="none"
                    fill="#f6f2e9"
                  />
                  <path d={'M' + l + ' 0v1.92 M' + r + ' 0v1.92'} strokeWidth=".119" />
                  {[1, 2].map((i) => (
                    <path key={i} d={'M' + (l + (i * (r - l)) / 3) + ' 1.844v.172'} />
                  ))}
                </g>
              </>
            ) : (
              <>
                {windows?.garden.map(([x, width]) => (
                  <rect key={'g' + x} x={x - width / 2} y={-0.178} width={width} height={0.21} />
                ))}
                {windows?.side.map(([z, width]) => (
                  <rect key={'s' + z} x={w - 0.038} y={z - width / 2} width={0.212} height={width} />
                ))}
                {windows?.street.map(([x, width]) => (
                  <rect key={'r' + x} x={x - width / 2} y={d - 0.039} width={width} height={0.216} />
                ))}
                {windows?.entrance && (
                  <>
                    <rect
                      x={windows.entrance[0] - windows.entrance[1] / 2}
                      y={d - 0.076}
                      width={windows.entrance[1]}
                      height={0.27}
                      stroke="none"
                    />
                    <path
                      fill="none"
                      d={'M' + (windows.entrance[0] - 0.688) + ' ' + d + ' v-1.36 a1.36 1.36 0 0 1 1.36 1.36'}
                    />
                  </>
                )}
                {outside && (
                  <rect
                    x={outside.x}
                    y={outside.z}
                    width={outside.w}
                    height={outside.d}
                    fill="none"
                    stroke="#969687"
                    strokeWidth=".087"
                  />
                )}
              </>
            )}
          </g>
          <g stroke="#aaa292" strokeWidth=".025" fill="none">
            {shapes.map((v, i) => (
              <Moebel key={v[6] + '-' + i} box={v} />
            ))}
          </g>
        </g>
        {!compact &&
          tours.map((q) => {
            const name = point(q)
            const text =
              q.key === 'live'
                ? 'Wohnen'
                : q.key === 'cook'
                  ? 'Küche'
                  : q.key === 'child'
                    ? 'Kind'
                    : q.key === 'wc'
                      ? 'WC'
                      : q.label
            const size = Math.min(double ? 0.389 : 0.326, (q.w - 0.171) / (0.542 * text.length + 1.018))
            const length = text.length * size * 0.538 + 0.365
            const [labelX, labelZ] = q.pin || [q.x + q.w / 2, q.z + q.d / 2]
            const atX = Math.max(q.x + length / 2 + 0.038, Math.min(q.x + q.w - length / 2 - 0.038, labelX))
            return (
              <g
                key={q.key}
                role={navigate ? 'button' : undefined}
                aria-label={navigate ? 'Zu ' + q.label : undefined}
                tabIndex={navigate ? 0 : undefined}
                className={navigate ? s.jump : undefined}
                onClick={() => showKey(name)}
                onKeyDown={(e) => {
                  if (navigate && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault()
                    showKey(name)
                  }
                }}
                aria-current={navigate && current === name ? 'location' : undefined}
              >
                <path d={outline(q)} fill="transparent" />
                <g
                  transform={`translate(${atX} ${labelZ})${flip ? ' scale(-1 1)' : ''}`}
                  data-pin={
                    marker ? [atX, labelZ, length / 2, size * 0.886, q.z, q.z + q.d].join(' ') : undefined
                  }
                >
                  <g>
                    <rect
                      x={-length / 2}
                      y={-size * 0.886}
                      width={length}
                      height={size * 1.772}
                      rx={0.114}
                      fill={current === name ? '#c5f74f' : '#fffefa'}
                      stroke="#cfc8b8"
                      strokeWidth=".018"
                    />
                    <text
                      textAnchor="middle"
                      y={size * 0.323}
                      fontSize={size}
                      fontWeight={550}
                      fill="#272c24"
                    >
                      {text}
                    </text>
                  </g>
                </g>
              </g>
            )
          })}
        {marker && (
          <g ref={marker} visibility="hidden" pointerEvents="none">
            <circle r=".222" stroke="#fff" strokeWidth=".036" fill="#253b19" />
            <path
              d="M0 -.309 .144 .11 0 .043 -.144 .11Z"
              fill="#c5f74f"
              stroke="white"
              strokeWidth=".018"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    </svg>
  )
}
