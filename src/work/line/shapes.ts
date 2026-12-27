import { even, flow, type Knot, type Line, type Pt } from './flow'

export interface Rect { x: number; y: number; w: number; h: number }
/** A section's real size, and the clear area inside it kept for the drawing. */
export interface Box { W: number; H: number; phone: boolean; stage: Rect }

export const PHONE = 940
export const EDGE = 22
const WIDE = [0.76, 0.47, 0.04, 0.96, 0.2, 0.96], SMALL = ['l', 'r', 'l', 'r', 'l', 'r']

/** Where the line crosses from section i into section i + 1. Both sides use this, so they always meet. */
export function join(i: number, W: number, phone: boolean) {
  if (phone) return SMALL[i] === 'l' ? EDGE : W - EDGE
  const content = Math.min(W - 96, 1240)
  return (W - content) / 2 + content * WIDE[i]
}

const flip = (l: Line, W: number): Line => ({ ...l, pts: l.pts.map(([x, y]): Pt => [W - x, y]) })

/** On a phone the words come first, so the line keeps to the margin until the drawing's space begins. */
const beside = (x: number, b: Box): Knot[] => (b.phone ? [[x, 0, 90], [x, b.stage.y, 90]] : [[x, 0, 90]])

/**
 * The Zaunlabs mark, drawn without lifting the pen. Only two of its corners join an odd number of edges, so the one
 * stroke has to run between them: it starts at the loose end on the right and leaves at the lower left, down the page.
 */
const MARK: Pt[] = [[1, 0.183], [0.5, 0], [0, 0.183], [0.5, 0.366], [1, 0.183], [1, 0.45], [0.5, 0.634], [0.5, 0.366], [0, 0.55], [0, 0.817], [0.5, 0.634], [1, 0.817], [0.5, 1], [0, 0.817]]
export function opening({ W, H, stage: s, phone }: Box): Line {
  const h = Math.min(s.h * (phone ? 0.76 : 0.8), (s.w * (phone ? 0.62 : 0.72)) / 0.68), w = h * 0.68, x = s.x + (s.w - w) / 2, y = s.y + (s.h - h) * (phone ? 0.25 : 0.4)
  const mark = MARK.map(([a, b]): Pt => [x + a * w, y + b * h]), [ex, ey] = mark[mark.length - 1]
  const away = flow([[ex, ey, 90], [join(0, W, phone), H, 90]]).pts
  return even([...streets(mark, 5, 900).pts, ...away.slice(1)], [], 700)
}

/** Down into a wide smile, up over its far end, and away. The ends of the smile are `at[at.length - 6]` and `at[at.length - 4]`. */
export function smile(box: Box): Line {
  const { W, H, stage: s, phone } = box
  const a = phone ? W - join(0, W, phone) : join(0, W, phone), b = phone ? W - join(1, W, phone) : join(1, W, phone)
  // The smile is a third of a true circle; the line arrives along that same circle, then curls away round a smaller one.
  const r = phone ? 22 : 40, left = b + 1.866 * r, R = Math.min(((phone ? a : s.x + s.w * 0.97) - left) / 1.866, s.h * 0.62)
  const right = left + 1.732 * R, low = s.y + s.h * 0.5 + R * (phone ? 0.42 : 0.5), top = low - R / 2, cx = left - 0.866 * r, cy = top + r / 2
  const line = flow([...beside(a, box), [right + 0.134 * R, top - R / 2, 90, 0.8], [right, top, 120, 0.81], [left + 0.866 * R, low, 180, 0.85], [left, top, 240, 0.85], [cx, cy - r, 180, 0.85], [b, cy, 90, 0.93], [b, H, 90]])
  return phone ? flip(line, W) : line
}

export const TILT = -3
export function paper({ stage: s, phone }: Box): Rect {
  const w = Math.min(350, s.w - (phone ? 92 : 40)), h = 336
  return { x: s.x + (s.w - w) / 2, y: s.y + 12, w, h }
}
/** The middle of the amount in a given row, counted up from the bottom, after the paper's tilt. */
export function amount(b: Box): Pt {
  const p = paper(b), dx = p.w / 2 - 24 - 48, dy = p.h / 2 - 50, a = (TILT * Math.PI) / 180
  return [p.x + p.w / 2 + dx * Math.cos(a) - dy * Math.sin(a), p.y + p.h / 2 + dx * Math.sin(a) + dy * Math.cos(a)]
}
export function pen(b: Box, circled: boolean): Line {
  const { W, H, phone } = b, p = paper(b), [x, y] = amount(b), a = join(1, W, phone), z = join(2, W, phone), rx = 58, ry = 27, under = p.y + p.h + 30
  // Down the right side, once round, and off below, so the pen never crosses the number itself.
  const ring: Knot[] = [[x + rx, y, 96, 0.5], [x, y + ry, 180, 1.2], [x - rx, y, 270, 0.6], [x + 2, y - ry, 0, 1.2], [x + rx + 7, y + 3, 92, 0.6], [x - 6, y + ry + 14, 176, 1.1], [p.x + p.w * 0.2, under - 12, 176]]
  return flow(circled ? [...beside(a, b), ...ring, [z, H, 90]] : [...beside(a, b), [a - 2, p.y + p.h * 0.6, 91], [p.x + p.w * 0.5, under, 180], [z, H, 90]])
}

/** The sun's path: down to the horizon, round, and over the sky in half an ellipse. The sky is `at.at(-4)` to `at.at(-2)`. */
export function sun(b: Box): Line {
  const { W, H, phone, stage: s } = b, a = join(2, W, phone), z = join(3, W, phone), r = phone ? 15 : 26, x0 = a + 2 * r, base = s.y + s.h * (phone ? 0.86 : 0.84), top = s.y + (phone ? 40 : 96)
  const rx = (z - x0) / 2, ry = base - top, d = 0.42 * Math.hypot(rx, ry), up = (0.5523 * ry) / d, over = (0.5523 * rx) / d
  const bend = flow([...beside(a, b), [a, base, 90], [a + r, base + r, 0, 0.93], [x0, base, 270, 0.93]], 80).pts
  const sky = flow([[x0, base, 270, up], [x0 + rx, top, 0, over], [z, base, 90, up], [z, H, 90]], 400)
  const raw = [...bend, ...sky.pts.slice(1)], shift = bend.length - 1
  return even(raw, [0, shift, shift + sky.at[1], shift + sky.at[2], raw.length - 1])
}

/** A line along streets, with rounded corners. */
export function streets(corners: Pt[], r = 24, count?: number): Line {
  const raw: Pt[] = [corners[0]]
  for (let i = 1; i < corners.length - 1; i++) {
    const [p, c, n] = [corners[i - 1], corners[i], corners[i + 1]], one = Math.hypot(c[0] - p[0], c[1] - p[1]), two = Math.hypot(n[0] - c[0], n[1] - c[1]), k = Math.min(r, one / 2, two / 2)
    const from: Pt = [c[0] + ((p[0] - c[0]) / (one || 1)) * k, c[1] + ((p[1] - c[1]) / (one || 1)) * k], to: Pt = [c[0] + ((n[0] - c[0]) / (two || 1)) * k, c[1] + ((n[1] - c[1]) / (two || 1)) * k]
    for (let s = 0; s <= 8; s++) { const t = s / 8, u = 1 - t; raw.push([u * u * from[0] + 2 * u * t * c[0] + t * t * to[0], u * u * from[1] + 2 * u * t * c[1] + t * t * to[1]]) }
  }
  raw.push(corners[corners.length - 1])
  return even(raw, [], count)
}
/** The town: which streets there are, where the van is, its stops, and the way round when it stops. */
export function town(b: Box) {
  const { W, H, phone, stage: s } = b, a = join(3, W, phone), z = join(4, W, phone), X = (f: number) => z + (a - z) * f, Y = (f: number) => s.y + s.h * f
  const x = phone ? [X(0.72), X(0.52), X(0.22)] : [X(0.72), X(0.31), X(0.13)], y = phone ? [Y(0.1), Y(0.38), Y(0.8)] : [Y(0.08), Y(0.3), Y(0.82)]
  const way = (cut: boolean) => streets([[a, 0], [a, y[0]], [x[0], y[0]], [x[0], y[1]], [x[cut ? 2 : 1], y[1]], [x[cut ? 2 : 1], y[2]], [z, y[2]], [z, H]])
  const van: Pt = [x[1], (y[1] + y[2]) / 2], stops: Pt[] = [[(a + x[0]) / 2, y[0]], [(x[0] + x[1]) / 2, y[1]], [(x[2] + z) / 2, y[2]]]
  return { way, van, stops, across: phone ? [...y, s.y - 14] : [...y, Y(0.56), Y(1.04)], down: phone ? [a, ...x, z] : [a, ...x, z, X(0.88), X(0.52)], top: phone ? s.y - 14 : 0 }
}

/** The branch: one height for each day, then down through the ground and out. */
export function branch(b: Box, money: number[]) {
  const { W, H, phone, stage: s } = b, a = join(4, W, phone), z = join(5, W, phone), n = money.length, x0 = phone ? a + 30 : s.x + s.w * 0.05, x1 = z - (phone ? 34 : 70), ground = s.y + s.h * 0.68
  const X = (i: number) => x0 + ((x1 - x0) * i) / (n - 1), Y = (v: number) => ground - (v / 700) * s.h * 0.6, y = money.map(Y), gap = (x1 - x0) / (n - 1)
  const step = y.slice(1).map((v, i) => v - y[i]), lean = y.map((_, i) => (i === 0 || i === n - 1 ? 0 : step[i - 1] * step[i] <= 0 ? 0 : (2 * step[i - 1] * step[i]) / (step[i - 1] + step[i])))
  const run: Pt[] = []
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14, u = 1 - t; run.push([X(i) + gap * t, u * u * (1 + 2 * t) * y[i] + u * u * t * lean[i] + t * t * (3 - 2 * t) * y[i + 1] - t * t * u * lean[i + 1]]) }
  run.push([X(n - 1), y[n - 1]])
  const first = phone ? flow([...beside(a, b), [x0, y[0], 0, 0.8]], 90).pts : flow([[a, 0, 90], [x0 - 44, y[0] - 70, 90, 0.8], [x0, y[0], 0]], 90).pts
  const last = flow([[X(n - 1), y[n - 1], 0, 0.5], [z, H, 90]], 90).pts
  return { line: even([...first, ...run.slice(1), ...last.slice(1)]), at: (i: number): Pt => [X(i), y[i]], ground, gap, x0 }
}

export const PLUG = { w: 276, h: 66 }
export function cord(b: Box) {
  const { W, H, phone, stage: s } = b, a = join(5, W, phone), left = phone ? EDGE : s.x + s.w * 0.12, y = s.y + s.h * 0.5
  return { line: flow([...beside(a, b), [left + PLUG.w - 6, y, 180, 1.05]]), left, y, H }
}

/** Top and bottom of something, measured from the top of its section. */
export type Span = [top: number, bottom: number]
/** Down the margin beside each group of projects, with one loop as it crosses to the other side between groups. */
export function weave(W: number, H: number, phone: boolean, groups: Span[]): Line {
  const x = join(5, W, phone), side = (W - Math.min(W - 96, 1240)) / 2, out = phone ? EDGE : side - Math.min(side / 2, 64), r = phone ? 20 : 36
  const at = (right: boolean) => (right ? W - out : out), knots: Knot[] = [[x, 0, 90], [at(true), groups[0][0], 90]]
  let right = true
  groups.forEach(([, bottom], i) => {
    const next = groups[i + 1]?.[0] ?? H, y = (bottom + next) / 2 + r, go = right ? 180 : 0, s = right ? -1 : 1, last = i === groups.length - 1
    knots.push([at(right), bottom, 90], [W / 2, y, go, 0.9], [W / 2 + s * r, y - r, 270, 0.93], [W / 2, y - 2 * r, 180 - go, 0.93], [W / 2 - s * r, y - r, 90, 0.93], [W / 2, y, go, 0.93], [last ? x : at(!right), next, 90])
    right = !right
  })
  return flow(knots, 1600)
}
