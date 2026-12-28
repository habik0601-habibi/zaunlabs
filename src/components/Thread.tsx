import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { even, flow, path, type Knot, type Pt } from '../work/line/flow'
import { streets } from '../work/line/shapes'

/** Below this width the line keeps to the left margin and steps out only for each section's drawing. */
const SMALL = 940
const STRIP = 84 // the work strip's own line, measured up from the strip's bottom edge
/** How fast a glint slides, in pixels a second, and how far each of its strokes reaches either side of its middle. */
const GLINT = { speed: 300, reach: Array.from({ length: 22 }, (_, k) => 92 - k * 4) }
/** The Zaunlabs mark in one stroke, as on the work page. */
const MARK: Pt[] = [[1, 0.183], [0.5, 0], [0, 0.183], [0.5, 0.366], [1, 0.183], [1, 0.45], [0.5, 0.634], [0.5, 0.366], [0, 0.55], [0, 0.817], [0.5, 0.634], [1, 0.817], [0.5, 1], [0, 0.817]]

interface Spot { l: number; r: number; t: number; b: number }
type Spots = Record<string, Spot>
interface Route { start: Pt; web: Pt[]; ai: Pt[] }

const run = (knots: Knot[]) => flow(knots, 200 + knots.length * 40).pts
/** Once round a circle that rests on the line at x, y. */
const loop = (x: number, y: number, r: number): Knot[] => [[x, y, 0], [x + r, y - r, 270, 0.93], [x, y - 2 * r, 180, 0.93], [x - r, y - r, 90, 0.93], [x, y, 0, 0.93]]
/** Once round a square that rests on the line, from x to x + s. */
const square = (x: number, y: number, s: number, c = 12): Knot[] => [[x + c, y, 0], [x + s - c, y, 0], [x + s, y - c, 270], [x + s, y - s + c, 270], [x + s - c, y - s, 180], [x + c, y - s, 180], [x, y - s + c, 90], [x, y - c, 90], [x + c, y, 0]]

/** Through the send button, where it is hidden, and down into the socials panel. */
const plug = ({ send, social }: Spots): Knot[] => { const x = (send.l + send.r) / 2, y = (send.t + send.b) / 2; return [[x - 22, y, 0], [x, y + 22, 90], [x, social.t + 12, 90]] }

/** Desktop: from the cubes, through the work, apart and together again, along the steps, under the photos, into the form. */
function wide(W: number, s: Spots): Route {
  const side = s.words.l, L = side - Math.min(side / 2, 60), R = W - L, cx = W / 2
  const start: Pt = [W * 0.77, s.hero.b - s.hero.b * 0.105], sy = s.strip.b - STRIP, fork = (s.fork.t + s.fork.b) / 2
  const wx = (s.web.l + s.web.r) / 2, ax = (s.ai.l + s.ai.r) / 2, px = (s.points.l + s.points.r) / 2, turn = s.points.t - 34, low = s.points.b + 52, out = Math.min(400, cx - 70), hub = s.hub, T = s.track.b - 8, P = s.pegs, by = (s.send.t + s.send.b) / 2
  const [one, two, three] = [s.step1.l, s.step2.l, s.step3.l]
  // Both halves go round the heading and come down into the logo together.
  const meet: Knot[] = [[cx, hub.t - 74, 90], [cx, hub.t + 10, 90]]
  return {
    start,
    web: [
      ...run([[...start, 172], [W * 0.45, start[1] + 26, 180], [L + 90, start[1] + 4, 180], [L, start[1] + 94, 90], [L, sy - 60, 90], [s.strip.l + 4, sy, 0]]),
      ...run([[s.strip.r - 4, sy, 0], [R, sy + 60, 90], [R, fork - 60, 90], [R - 60, fork, 180], [wx + 60, fork, 180], [wx, fork + 60, 90], [wx, s.web.b, 90, 0.55], [cx - out, s.meet.t + 126, 90, 0.55], [cx - out, s.meet.b - 10, 90], ...meet]),
      ...run([[cx, hub.b - 10, 90], [cx, s.diagram.b - 50, 90], [cx - 60, s.diagram.b + 10, 180], [L + 60, s.diagram.b + 10, 180], [L, s.diagram.b + 70, 90], [L, T - 60, 90], [one, T, 0], ...loop(one + 52, T, 46), ...square(two + 4, T, 88), [three, T, 0], [three + 150, T - 74, 312, 0.8], [Math.min(three + 260, R - 70), T - 122, 0], [R, T - 50, 90],
        // Behind the three glass cards, where it shows through, and back out to the margin.
        [R, turn - 60, 90], [R - 60, turn, 180], [px + 60, turn, 180], [px, turn + 60, 90], [px, low - 60, 90], [px + 60, low, 0], [R - 60, low, 0], [R, low + 60, 90],
        [R, P.t - 60, 90], [P.r, P.t, 180], [cx, P.t + 50, 180], [P.l, P.t, 180], [L, P.t + 60, 90], [L, by - 60, 90], [L + 60, by, 0], [s.send.l + 8, by, 0], ...plug(s)]),
    ],
    ai: run([[ax + 200, fork, 180], [ax + 60, fork, 180], [ax, fork + 60, 90], [ax, s.ai.b, 90, 0.55], [cx + out, s.meet.t + 126, 90, 0.55], [cx + out, s.meet.b - 10, 90], ...meet]),
  }
}

function narrow(W: number, s: Spots): Route {
  const L = 14, A = 28, cx = W / 2, m = s.mark, h = m.b - m.t, sy = s.strip.b - STRIP, hub = s.hub, D = s.diagram, pc = (s.web.l + s.web.r) / 2, P = s.pegs, by = (s.send.t + s.send.b) / 2, off = W + 40
  const mark = MARK.map(([x, y]): Pt => [m.l + x * h * 0.68, m.t + y * h]), [ex, ey] = mark[mark.length - 1]
  const step = (k: string) => (s[k].t + s[k].b) / 2 + 4
  /** Off the right edge of the screen, and back in underneath. */
  const under = (y: number, back: number): Knot[] => [[off, (y + back) / 2, 90], [W - 10, back, 180], [L + 44, back, 180], [L, back + 44, 90]]
  const [a, b, c] = [step('step1'), step('step2'), step('step3')], q = 10
  return {
    start: mark[0],
    web: [
      ...streets(mark, 5, 700).pts,
      ...run([[ex, ey, 90], [L, ey + 90, 90], [L, sy - 30, 90], [s.strip.l + 4, sy, 0], [W + 10, sy, 0], ...under(sy, s.strip.b + 38),
        [L, s.web.t - 80, 90], [L + 40, s.web.t - 40, 0], [pc - 46, s.web.t - 40, 0], [pc - 6, s.web.t, 90], [pc - 6, s.ai.b, 90], [pc - 46, s.ai.b + 40, 180], [L + 40, s.ai.b + 40, 180], [L, s.ai.b + 80, 90],
        [L, D.t - 22, 90], [L + 40, D.t + 10, 0], [cx - 40, D.t + 10, 0], [cx, D.t + 50, 90], [cx, hub.t + 10, 90]]),
      ...run([[cx, hub.b - 10, 90], [cx, D.b - 36, 90], [cx - 40, D.b + 4, 180], [L + 40, D.b + 4, 180], [L, D.b + 44, 90],
        [L, a, 90], [L + 20, a + 20, 0, 0.93], [L + 40, a, 270, 0.93], [L + 20, a - 20, 180, 0.93], [L, a, 90, 0.93],
        [L, b + 20 - q, 90], [L + q, b + 20, 0], [L + 40 - q, b + 20, 0], [L + 40, b + 20 - q, 270], [L + 40, b - 20 + q, 270], [L + 40 - q, b - 20, 180], [L + q, b - 20, 180], [L, b - 20 + q, 90], [L, b + 20 - q, 90],
        [L, c + 13, 90], [L + 9, c + 17, 332], [L + 34, c + 4, 332], [L + 34, c - 4, 208], [L + 9, c - 17, 208], [L, c - 13, 90], [L, c + 13, 90],
        [L, P.t - 34, 90], [L + 40, P.t, 0], [cx + 10, P.t + 22, 0], [W + 10, P.t, 0], ...under(P.t, P.b + 26),
        [L, by - 36, 90], [s.send.l + 8, by, 0], ...plug(s)]),
    ],
    ai: run([[pc - 6, s.web.b, 90], [pc + 8, s.ai.t - 8, 90], [pc + 8, s.ai.b + 12, 90], [pc - 34, s.ai.b + 54, 180], [A + 40, s.ai.b + 54, 180], [A, s.ai.b + 94, 90], [A, D.t - 26, 90], [A + 36, D.t + 10, 0], [cx - 40, D.t + 10, 0]]),
  }
}

export function Thread() {
  const svg = useRef<SVGSVGElement>(null), web = useRef<SVGPathElement>(null), ai = useRef<SVGPathElement>(null), light = useRef<SVGGElement>(null), [route, setRoute] = useState<Route | null>(null)

  useLayoutEffect(() => {
    const home = svg.current!.parentElement!
    let was = ''
    const read = () => {
      const o = home.getBoundingClientRect(), spots: Spots = {}
      home.querySelectorAll<HTMLElement>('[data-at]').forEach((e) => {
        const r = e.getBoundingClientRect()
        spots[e.dataset.at!] = { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }
      })
      const now = JSON.stringify([o.width, spots])
      if (now === was) return
      was = now
      const next = (innerWidth < SMALL ? narrow : wide)(o.width, spots)
      next.web = even(next.web, [], 3000).pts; next.ai = even(next.ai, [], 700).pts
      // The photos hang from wherever the line passes them.
      home.querySelectorAll<HTMLElement>('[data-peg]').forEach((e) => {
        const box = spots.pegs, x = box.l + e.offsetLeft + e.offsetWidth / 2, near = next.web.filter((p) => p[1] > box.t - 30 && p[1] < box.t + 70)
        const p = near.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a), near[0])
        if (p) e.style.top = `${p[1] - box.t - 7}px`
      })
      setRoute(next)
    }
    read()
    const watch = new ResizeObserver(read)
    watch.observe(home); home.querySelectorAll('[data-at]').forEach((e) => watch.observe(e))
    document.fonts?.ready.then(read)
    return () => watch.disconnect()
  }, [])

  // The line is drawn down to wherever the visitor has reached, and never undrawn.
  const far = useRef([0, 0])
  useEffect(() => {
    if (!route) return
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const strands: [SVGPathElement, Pt[]][] = [[web.current!, route.web], [ai.current!, route.ai]]
    const draw = () => {
      frame = 0
      let busy = false
      const down = scrollY + innerHeight * (0.98 - 0.2 * Math.min(1, scrollY / 400)) - (svg.current!.parentElement!.offsetTop || 0)
      strands.forEach(([p, pts], n) => {
        const last = pts.length - 1
        let i = 0
        while (i < last && pts[i][1] <= down) i++
        const goal = still.matches ? 1 : i / last, left = goal - far.current[n]
        if (still.matches) far.current[n] = 1
        else if (left > 0) { far.current[n] += Math.min(left, Math.max(left * 0.09, 0.0006)); busy ||= far.current[n] < goal }
        const f = far.current[n]
        p.style.visibility = f ? '' : 'hidden'
        if (f < 1) p.setAttribute('stroke-dasharray', `${f} 2`)
        else p.removeAttribute('stroke-dasharray')
      })
      if (busy) frame = requestAnimationFrame(draw)
    }
    const ask = () => { frame ||= requestAnimationFrame(draw) }
    draw(); addEventListener('scroll', ask, { passive: true }); still.addEventListener('change', ask)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', ask); still.removeEventListener('change', ask) }
  }, [route])

  // Faint glints slide along whatever part of the line is on screen, only as far as it has been drawn.
  useEffect(() => {
    if (!route) return
    const still = matchMedia('(prefers-reduced-motion: reduce)'), home = svg.current!.parentElement!
    const length = (pts: Pt[]) => pts.reduce((n, p, i) => (i ? n + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0)
    const strand = [route.web, route.ai].map((pts) => ({ pts, gap: length(pts) / (pts.length - 1) }))
    // Which strand, and how long to wait before setting off, in seconds.
    const glints = [{ on: 0, wait: 1 }, { on: 0, wait: 4 }, { on: 1, wait: 2 }].map((g) => ({ ...g, at: -1 }))
    const groups = [...light.current!.children] as SVGGElement[]
    let frame = 0, was = 0
    const move = (now: number) => {
      frame = requestAnimationFrame(move)
      const dt = Math.min(0.05, (now - was) / 1000), top = scrollY - home.offsetTop
      was = now
      glints.forEach((g, n) => {
        const { pts, gap } = strand[g.on], seen = (i: number) => pts[i][1] > top - 60 && pts[i][1] < top + innerHeight + 60
        const end = Math.floor((pts.length - 1) * far.current[g.on]), show = (o: number) => { groups[n].style.opacity = String(o) }
        if (g.at < 0) {
          if ((g.wait -= dt) > 0) return
          let i = 0
          while (i <= end && !seen(i)) i++
          if (i > end) { g.wait = 0.5; return }
          g.at = i
        }
        g.at += (GLINT.speed * dt) / gap
        const i = Math.floor(g.at), left = (end - g.at) * gap
        if (left <= 0 || !seen(i)) { g.at = -1; g.wait = 1.5 + Math.random() * 2.5; show(0); return }
        // It brightens as it enters and fades before it reaches the end of the line.
        show(Math.min(1, left / 160, Math.max(0, pts[i][1] - top + 60) / 120))
        GLINT.reach.forEach((r, k) => {
          const a = Math.max(0, Math.round(g.at - r / gap)), b = Math.min(end, Math.round(g.at + r / gap))
          groups[n].children[k].setAttribute('d', path(pts.slice(a, b + 1)))
        })
      })
    }
    const set = () => { cancelAnimationFrame(frame); groups.forEach((g) => { g.style.opacity = '0' }); if (!still.matches) frame = requestAnimationFrame(move) }
    set(); still.addEventListener('change', set)
    return () => { cancelAnimationFrame(frame); still.removeEventListener('change', set) }
  }, [route])

  return (
    <svg className="thread" ref={svg} aria-hidden="true">
      <path ref={ai} className="ai" pathLength={1} d={route ? path(route.ai) : undefined} />
      <path ref={web} className="web" pathLength={1} d={route ? path(route.web) : undefined} />
      <g ref={light}>{[0, 1, 2].map((n) => <g className="glint" key={n} opacity={0}>{GLINT.reach.map((r) => <path key={r} />)}</g>)}</g>
      {route && <circle cx={route.start[0]} cy={route.start[1]} />}
    </svg>
  )
}
