export type Projekt = 'villa' | 'west' | 'doppel'
export type Modell = Exclude<Projekt, 'villa'>

export type Grunddaten = {
  id: string
  rooms: number
  area: number
  flip: number
}
export type Wohnung = Grunddaten & {
  floor: number
  state: number
  bay: number
  side: number[][]
  terrace?: (string | number)[][]
  windows: number[][]
  entry: number
  front: boolean
  log: number[]
}
export type Punkt = { name: string; key: string; floor: number; eye: number[] }
export type Raum = {
  key: string
  label: string
  x: number
  z: number
  w: number
  d: number
  y: number
  pin?: number[]
  extend?: number[][]
}
export type Plan = {
  ground: (string | number)[][]
  spots: Punkt[]
  dimensions: number[]
  tours: Raum[]
  lot?: Grunddaten & { side: string }
  openings?: { garden: number[][]; side: number[][]; street: number[][]; entrance: number[] | null }[]
}
export type Blick = {
  mode: 'orbit' | 'walk'
  spot: string
  id: string | null
  house: string
  level: number
  room: string | null
  day: number
  inside: boolean
}
export type Position = {
  x: number
  z: number
  heading: number
  house: string
  floor: number
  inside: boolean
}
export type Steuerung = {
  go: (name: string) => void
  choose: (id: string | null, reframe?: boolean) => void
  house: (id: string, reverse?: boolean) => void
  enter: (id: string, name?: string) => Promise<boolean | void>
  exit: () => void
  time: (h: number) => void
  joystick: (x: number, y: number) => void
  zoom: (step: number) => void
  pause: (active: boolean) => void
  region: (right?: number, bottom?: number) => void
  labels: (ids: string[] | null, visible: boolean) => void
  reset: () => void
  resize: () => void
  close: () => void
  state: () => Blick
  metrics: () => Record<string, unknown>
}
export type Ereignisse = {
  signal: AbortSignal
  report: (s: string, f: number) => void
  change: (view: Blick) => void
  position: (p: Position) => void
  pins: (items: [string, number, number][]) => void
  select: (id: string | null) => void
  hover: (id: string | null, x: number, y: number) => void
  busy: (loading: boolean) => void
  error: (s: string) => void
  complete: () => void
}
export type Garten = {
  open: (el: HTMLCanvasElement, project: Modell, hooks: Ereignisse) => Promise<Steuerung>
}
declare global {
  interface Window {
    NeonGarten?: Garten
  }
}
export const namen = { villa: 'Villa am Obstgarten', west: 'Westpark', doppel: 'Doppelhaus im Remstal' }
export const status = ['Frei', 'Reserviert', 'Verkauft']
export const etage = (i: number) => (i > 0 ? i + '. OG' : 'EG')
export function uhrzeit(h: number) {
  const min = Math.round(h * 60)
  return [Math.floor(min / 60), min % 60].map((n) => String(n).padStart(2, '0')).join(':')
}
