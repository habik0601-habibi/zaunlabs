import { useMemo, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { DEMO } from '../config'
import { Drawn, useBox, useLine } from '../line/Scene'
import { sun } from '../line/shapes'

type Sky = [string, string, string]
const DAWN: Sky = ['#3a4a80', '#6a5f86', '#e79a7c'], NOON: Sky = ['#2f65a0', '#4376a8', '#a9cbe0'], DUSK: Sky = ['#263a6b', '#625a86', '#e2794c']
const blend = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')
const clock = (u: number) => { const m = Math.round((390 + u * 780) / 10) * 10, h = Math.floor(m / 60); return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}` }
const light = (u: number) => (u < 0.4 ? 'The east side has the sun.' : u < 0.6 ? 'The sun is over the roof.' : u < 0.88 ? 'The west side has the sun.' : 'Lights are coming on.')
const TIERS = [{ x: 0, w: 200, y: 150, n: 13 }, { x: 14, w: 172, y: 70, n: 4 }, { x: 34, w: 130, y: 10, n: 3 }]

export function Quarterlight() {
  const { section, stage, box } = useBox(), [u, setU] = useState(0.85), [used, setUsed] = useState(false)
  const line = useMemo(() => box && sun(box), [box]), cord = useLine(box, line, 'rest'), [a, b] = line ? [line.at.at(-4)!, line.at.at(-2)!] : [0, 1]
  const at = line?.pts[Math.round(a + (b - a) * u)], put = (n: number) => { setU(Math.max(0.03, Math.min(0.97, n))); setUsed(true) }
  const drag = (e: PointerEvent) => {
    if (!line || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    const o = section.current!.getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top
    let best = a, far = Infinity
    for (let i = a; i <= b; i++) { const d = Math.hypot(line.pts[i][0] - x, line.pts[i][1] - y); if (d < far) { far = d; best = i } }
    put((best - a) / (b - a))
  }
  const keys = (e: KeyboardEvent) => { const n = { ArrowRight: u + 0.04, ArrowUp: u + 0.04, ArrowLeft: u - 0.04, ArrowDown: u - 0.04, Home: 0, End: 1 }[e.key]; if (n !== undefined) { e.preventDefault(); put(n) } }
  const k = Math.min(1, Math.abs(u - 0.5) * 2) ** 2.2, sky = NOON.map((c, i) => blend(c, (u < 0.5 ? DAWN : DUSK)[i], k)), warm = blend('#ffffff', '#ffc48a', k), dark = blend(sky[1], '#1b2340', 0.32)
  const east = blend(dark, warm, u < 0.5 ? 0.9 : Math.max(0.12, 0.9 - (u - 0.5) * 3)), west = blend(dark, warm, u > 0.5 ? 0.9 : Math.max(0.12, 0.9 - (0.5 - u) * 3)), lit = u > 0.88 ? 1 : 0
  const s = box?.stage, scale = box ? (box.phone ? Math.min(0.62, (s!.h * 0.66) / 470) : Math.min((s!.h * 0.66) / 470, (s!.w * 0.21) / 200)) : 1, floor = box && s ? box.H : 0
  const tx = box && s ? (box.phone ? box.W / 2 - 100 * scale : s.x + s.w * 0.84 - 200 * scale) : 0, ty = floor - 470 * scale
  return (
    <section id="quarterlight" className="quarterlight" ref={section} style={{ background: `linear-gradient(${sky[0]}, ${sky[1]} 74%, ${sky[2]})` }}>
      <Drawn at={cord.ref} section={section}>
        {box && <>
          {[[0, 0.17, 96], [0.19, 0.13, 60], [0.36, 0.16, 78], [0.53, 0.09, 112], [0.8, 0.09, 74], [0.9, 0.1, 104]].map(([x, w, h]) => <rect key={x} x={x * box.W} y={box.H - h * (box.phone ? 0.7 : 1)} width={w * box.W + 1} height={h} fill={dark} opacity=".5" />)}
          <g transform={`translate(${tx} ${ty}) scale(${scale})`}>
            <path d={`M100 470L${100 - (u - 0.5) * 900} 500V470Z`} fill={dark} opacity=".35" />
            {TIERS.map((t) => { const h = 20, half = t.w * 0.46; return <g key={t.y} transform={`translate(${t.x} ${t.y})`}>
              <rect width={half} height={t.y === 150 ? 330 : t.n * h} fill={east} /><rect x={half} width={t.w - half} height={t.y === 150 ? 330 : t.n * h} fill={west} />
              {Array.from({ length: t.y === 150 ? 16 : t.n }, (_, i) => <g key={i}><rect x="-4" y={i * h} width={t.w + 8} height="4" fill={blend(west, '#ffffff', 0.35)} /><rect x="5" y={i * h + 6} width={half - 9} height="11" fill={dark} opacity=".42" /><rect x={half + 5} y={i * h + 6} width={t.w - half - 10} height="11" fill={dark} opacity=".3" />
                {lit > 0 && [0, 1, 2, 3, 4].filter((c) => (i * 7 + c * 5 + t.x) % 3 === 0).map((c) => <rect key={c} x={8 + (c * (t.w - 26)) / 4.6} y={i * h + 6} width="18" height="11" fill="#ffd98a" />)}</g>)}
              {[0.06, 0.14, 0.88, 0.95].map((f) => <circle key={f} cx={t.w * f} cy="-5" r="7" fill={blend('#3f6b45', dark, k * 0.4)} />)}
            </g> })}
          </g></>}
      </Drawn>
      <div className="words">
        <h2>Homes sold by their light</h2>
        <p>For developers and estate agents. Buyers move the sun, step inside and pick a home before it’s built.</p>
        <p className="cue" aria-live="off">{used ? `${clock(u)}. ${light(u)}` : 'Drag the sun.'}</p>
        <div className="acts"><a className="open" href={DEMO.quarterlight}>Open Quarterlight</a></div>
        <p className="by">Concept by Zaunlabs</p>
      </div>
      <div className="stage" ref={stage} />
      {at && <div className="sun" role="slider" tabIndex={0} aria-label="Time of day" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(u * 100)} aria-valuetext={`${clock(u)}. ${light(u)}`} style={{ left: at[0], top: at[1], ['--sun' as string]: blend('#fff3c4', '#ffb35c', k) }}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag} onKeyDown={keys} />}
    </section>
  )
}
