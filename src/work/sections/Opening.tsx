import { useMemo, useRef, useState, type PointerEvent } from 'react'
import { calm, Drawn, useBox, useLine } from '../line/Scene'
import { opening } from '../line/shapes'
import type { Pt } from '../line/flow'

const NAMES = [['ivy', 'Ivy'], ['invoices', 'Invoices'], ['quarterlight', 'Quarterlight'], ['halfpast', 'Halfpast'], ['bough', 'Bough'], ['more', 'And 14 more']]
/** The loose end moves most; the far end, joined to the next section, not at all. */
const tug = (pts: Pt[], x: number, y: number): Pt[] => pts.map((p, i) => { const k = (1 - i / (pts.length - 1)) ** 2.2; return [p[0] + x * k, p[1] + y * k] })
export const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })

export function Opening() {
  const { section, stage, box } = useBox(), line = useMemo(() => box && opening(box), [box])
  const [pull, setPull] = useState<Pt | null>(null), start = useRef<Pt>([0, 0])
  const shown = useMemo(() => line && (pull ? { ...line, pts: tug(line.pts, ...pull) } : line), [line, pull])
  const cord = useLine(box, shown, 'rest', !!pull), end = shown?.pts[0]
  const release = (x: number, y: number) => {
    setPull(null)
    cord.move((pts, t) => (t > 1.5 ? null : tug(pts, x * Math.cos(t * 17) * Math.exp(-t * 3.6), y * Math.cos(t * 17) * Math.exp(-t * 3.6))))
    if (Math.hypot(x, y) > 24) setTimeout(() => go('ivy'), calm() ? 0 : 420)
  }
  const drag = (e: PointerEvent): Pt => { const x = e.clientX - start.current[0], y = e.clientY - start.current[1], k = Math.min(1, 150 / (Math.hypot(x, y) || 1)); return [x * k, y * k] }
  return (
    <section className="opening" ref={section}>
      <Drawn at={cord.ref} section={section} still />
      <div className="words"><h1>Try our work before you hire us.</h1><p>Our logo is one unbroken line, and it runs through all of our work. Pull its loose end to start.</p>
        <nav aria-label="Projects">{NAMES.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}</nav></div>
      <div className="stage" ref={stage} />
      {end && <button className="end" style={{ left: end[0], top: end[1] }} aria-label="Pull the line to see the first project"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = [e.clientX, e.clientY]; setPull([0, 0]) }}
        onPointerMove={(e) => pull && setPull(drag(e))}
        onPointerUp={(e) => { if (!pull) return; const [x, y] = drag(e); if (Math.hypot(x, y) < 6) release(-34, 26); else release(x, y) }}
        onPointerCancel={() => pull && release(0, 0)}
        onClick={(e) => { if (e.detail === 0) release(-34, 26) }} />}
    </section>
  )
}
