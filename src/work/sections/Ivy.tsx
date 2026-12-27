import { useMemo, useRef, useState } from 'react'
import { DEMO } from '../config'
import { Drawn, useBox, useLine } from '../line/Scene'
import { path, type Pt } from '../line/flow'
import { smile } from '../line/shapes'

let audio: AudioContext | null = null
function ring() {
  audio ??= new AudioContext()
  const t = audio.currentTime, out = audio.createGain()
  out.connect(audio.destination); out.gain.setValueAtTime(0, t)
  for (const s of [0, 0.45]) { out.gain.linearRampToValueAtTime(0.07, t + s + 0.03); out.gain.setValueAtTime(0.07, t + s + 0.28); out.gain.linearRampToValueAtTime(0, t + s + 0.34); out.gain.setValueAtTime(0, t + s + 0.45) }
  for (const f of [440, 480]) { const o = audio.createOscillator(); o.frequency.value = f; o.connect(out); o.start(t); o.stop(t + 1) }
}
/** Bends only the smile: fixed at both ends, most in the middle. */
const bend = (pts: Pt[], a: number, b: number, by: number): Pt[] => pts.map((p, i) => (i <= a || i >= b ? p : [p[0], p[1] + by * Math.sin((Math.PI * (i - a)) / (b - a)) ** 2]))

export function Ivy() {
  const { section, stage, box } = useBox(), line = useMemo(() => box && smile(box), [box])
  const [pull, setPull] = useState<number | null>(null), [rung, setRung] = useState(false), [sound, setSound] = useState(false), from = useRef(0)
  const [a, b] = line ? [line.at.at(-6)!, line.at.at(-4)!] : [0, 1]
  const shown = useMemo(() => line && (pull ? { ...line, pts: bend(line.pts, a, b, pull) } : line), [line, pull, a, b])
  const cord = useLine(box, shown, 'rest', pull !== null)
  const pluck = (by: number) => {
    setPull(null); setRung(true)
    if (sound) ring()
    cord.move((pts, t) => (t > 1.7 ? null : bend(pts, a, b, by * Math.cos(t * 62) * Math.exp(-t * 2.6))))
  }
  return (
    <section id="ivy" className="ivy" ref={section}>
      <Drawn at={cord.ref} section={section}>
        {line && <path className="grab" d={path(line.pts.slice(a, b + 1))}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); from.current = e.clientY; setPull(0) }}
          onPointerMove={(e) => pull !== null && setPull(Math.max(-80, Math.min(80, e.clientY - from.current)))}
          onPointerUp={() => pull !== null && pluck(Math.abs(pull) < 8 ? 26 : pull)}
          onPointerCancel={() => setPull(null)} />}
      </Drawn>
      <div className="words">
        <h2>Ivy answers the phone</h2>
        <p>An AI receptionist for clinics, salons and anyone who can’t stop work to pick up. She takes the call and books the visit.</p>
        <p className="cue" aria-live="polite">{rung ? '“Halden Row Dental, this is Ivy. How can I help?”' : 'Pluck her smile to make it ring.'}</p>
        <div className="acts"><a className="open" href={DEMO.ivy}>Call Ivy</a><button className="quiet" onClick={() => pluck(26)}>Ring</button><button className="quiet" aria-pressed={sound} onClick={() => { setSound(!sound); if (!sound) ring() }}>{sound ? 'Sound is on' : 'Sound is off'}</button></div>
        <p className="by">Concept by Zaunlabs</p>
      </div>
      <div className="stage" ref={stage} />
    </section>
  )
}
