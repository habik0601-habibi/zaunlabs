import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { mix, path, type Line, type Pt } from './flow'
import { PHONE, type Box } from './shapes'

const query = matchMedia('(prefers-reduced-motion: reduce)')
export const calm = () => query.matches

/** Measures the section and the space kept for the drawing. Layout is the truth; the line is drawn to fit it. */
export function useBox() {
  const section = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), [box, set] = useState<Box | null>(null)
  useLayoutEffect(() => {
    const read = () => {
      const s = section.current!, g = stage.current!, a = s.getBoundingClientRect(), b = g.getBoundingClientRect()
      const next = { W: a.width, H: a.height, phone: innerWidth < PHONE, stage: { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height } }
      set((was) => (JSON.stringify(was) === JSON.stringify(next) ? was : next))
    }
    read()
    const watch = new ResizeObserver(read)
    watch.observe(section.current!, { box: 'border-box' }); watch.observe(stage.current!)
    return () => watch.disconnect()
  }, [])
  return { section, stage, box }
}

/** Changes the line for a moment (a swing, a ring). Returns null once it has settled. */
export type Shake = (pts: Pt[], seconds: number) => Pt[] | null

/**
 * Draws the line. A new `pose` glides from wherever the line is now; a new size just redraws it.
 * `follow` says the line is under the visitor's finger, so it moves at once.
 */
export function useLine(box: Box | null, line: Line | null, pose: string, follow = false) {
  const ref = useRef<SVGPathElement>(null), now = useRef<Pt[]>([]), last = useRef(pose), shake = useRef<{ f: Shake; t: number } | null>(null), glide = useRef<{ from: Pt[]; t: number } | null>(null)
  const goal = useRef<Pt[]>([]), frame = useRef(0)
  const draw = useRef(() => {})
  draw.current = () => {
    cancelAnimationFrame(frame.current); frame.current = 0
    const t = performance.now(); let pts = goal.current, busy = false
    if (glide.current) {
      const k = (t - glide.current.t) / 650
      if (k < 1) { pts = mix(glide.current.from, pts, 1 - (1 - k) ** 3); busy = true } else glide.current = null
    }
    if (shake.current) { const s = shake.current.f(pts, (t - shake.current.t) / 1000); if (s) { pts = s; busy = true } else shake.current = null }
    now.current = pts; ref.current?.setAttribute('d', path(pts))
    if (busy) frame.current = requestAnimationFrame(() => draw.current())
  }
  useLayoutEffect(() => {
    if (!line) return
    if (last.current !== pose && now.current.length && !follow && !calm()) glide.current = { from: now.current, t: performance.now() }
    else if (follow) glide.current = null
    last.current = pose; goal.current = line.pts; draw.current()
  }, [line, pose, follow])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return { ref, now, move: (f: Shake) => { if (!calm()) { shake.current = { f, t: performance.now() }; draw.current() } } }
}

/** The line is drawn as the page scrolls past it, and is simply there with reduced motion. */
function useReveal(ref: RefObject<SVGPathElement | null>, section: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let far = 0
    const f = () => {
      const p = ref.current, s = section.current
      if (!p || !s || far >= 1) return
      const r = s.getBoundingClientRect(), room = innerHeight
      far = calm() ? 1 : Math.max(far, Math.min(1, (room * 0.92 - r.top) / Math.min(r.height * 0.8, room * 0.8)))
      if (far >= 1) { p.removeAttribute('stroke-dasharray'); p.removeAttribute('pathLength'); p.style.visibility = ''; removeEventListener('scroll', f) }
      else { p.style.visibility = far <= 0 ? 'hidden' : ''; p.setAttribute('pathLength', '1'); p.setAttribute('stroke-dasharray', `${Math.max(0, far)} 2`) }
    }
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); query.addEventListener('change', f)
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f); query.removeEventListener('change', f) }
  }, [ref, section])
}

export function Drawn({ at, section, still, children }: { at: RefObject<SVGPathElement | null>; section: RefObject<HTMLElement | null>; still?: boolean; children?: React.ReactNode }) {
  const none = useRef<SVGPathElement>(null)
  useReveal(still ? none : at, section)
  return <svg className="line" aria-hidden="true">{children}<path ref={at} className="cord" /></svg>
}
