export type Pt = [number, number]
/** x, y, direction in degrees (0 right, 90 down, 180 left, 270 up), and how firmly it holds that direction. */
export type Knot = [x: number, y: number, deg: number, hold?: number]
export interface Line { pts: Pt[]; at: number[] }

export const COUNT = 260
const rad = (d: number) => (d * Math.PI) / 180
const gap = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1])

/** Evenly spaced points along a run of points. `marks` are indexes to keep track of; they come back as indexes in the new run. */
export function even(raw: Pt[], marks: number[] = [], count = COUNT): Line {
  const run = [0]
  for (let i = 1; i < raw.length; i++) run.push(run[i - 1] + gap(raw[i - 1], raw[i]))
  const total = run[run.length - 1] || 1, pts: Pt[] = []
  for (let i = 0, j = 0; i < count; i++) {
    const want = (total * i) / (count - 1)
    while (j < raw.length - 2 && run[j + 1] < want) j++
    const k = Math.min(1, Math.max(0, (want - run[j]) / (run[j + 1] - run[j] || 1)))
    pts.push([raw[j][0] + (raw[j + 1][0] - raw[j][0]) * k, raw[j][1] + (raw[j + 1][1] - raw[j][1]) * k])
  }
  return { pts, at: marks.map((m) => Math.round((run[m] / total) * (count - 1))) }
}

/** One smooth line through the knots, always leaving each knot in the direction it arrived. */
export function flow(knots: Knot[], count = COUNT): Line {
  const raw: Pt[] = [[knots[0][0], knots[0][1]]], marks = [0], steps = 48
  for (let i = 1; i < knots.length; i++) {
    const a = knots[i - 1], b = knots[i], d = gap([a[0], a[1]], [b[0], b[1]]) * 0.42
    const ha = d * (a[3] ?? 1), hb = d * (b[3] ?? 1)
    const x1 = a[0] + Math.cos(rad(a[2])) * ha, y1 = a[1] + Math.sin(rad(a[2])) * ha
    const x2 = b[0] - Math.cos(rad(b[2])) * hb, y2 = b[1] - Math.sin(rad(b[2])) * hb
    for (let s = 1; s <= steps; s++) {
      const t = s / steps, u = 1 - t
      raw.push([u * u * u * a[0] + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * b[1]])
    }
    marks.push(raw.length - 1)
  }
  return even(raw, marks, count)
}

export const mix = (a: Pt[], b: Pt[], k: number): Pt[] => b.map((p, i) => [a[i][0] + (p[0] - a[i][0]) * k, a[i][1] + (p[1] - a[i][1]) * k])
export const path = (pts: Pt[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')
