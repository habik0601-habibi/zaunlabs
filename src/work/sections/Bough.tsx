import { useMemo, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { DEMO } from '../config'
import { Drawn, useBox, useLine } from '../line/Scene'
import { branch } from '../line/shapes'
import { answer, date, DAYS, EVENTS, left } from './money'

export function Bough() {
  const { section, stage, box } = useBox(), [day, setDay] = useState(2), [used, setUsed] = useState(false)
  const tree = useMemo(() => box && branch(box, left(day)), [box, day]), cord = useLine(box, tree && tree.line, `day${day}`)
  const put = (d: number) => { setDay(Math.max(0, Math.min(DAYS - 1, d))); setUsed(true) }, at = tree?.at(day), said = answer(day)
  const drag = (e: PointerEvent) => { if (tree && e.currentTarget.hasPointerCapture(e.pointerId)) { const d = Math.round((e.clientX - section.current!.getBoundingClientRect().left - tree.x0) / tree.gap); if (d !== day) put(d) } }
  const keys = (e: KeyboardEvent) => { const n = { ArrowRight: day + 1, ArrowUp: day + 1, ArrowLeft: day - 1, ArrowDown: day - 1, Home: 0, End: DAYS - 1 }[e.key]; if (n !== undefined) { e.preventDefault(); put(n) } }
  return (
    <section id="bough" className="bough" ref={section}>
      {box && tree && <><div className="soil" style={{ top: tree.ground }} />
        {EVENTS.map((e) => <span key={e.day} className="tick" style={{ left: tree.at(e.day)[0] }}>{e.name}<br />Mar {e.day + 1}</span>)}</>}
      <Drawn at={cord.ref} section={section}>
        {tree && at && <>{[1, 5, 7, 12].map((d) => { const p = tree.at(d); return <g key={d} className="leaf" style={{ transform: `translate(${p[0]}px, ${p[1]}px)` }}><path d="M0 0C-3-22 6-38 26-44C28-24 20-8 0 0Z" /></g> })}
          <g className="leaf" style={{ transform: `translate(${at[0]}px, ${at[1]}px)` }}><path className="stem" d="M0 0V26" /></g></>}
      </Drawn>
      <div className="words">
        <h2>Can I buy this, and when?</h2>
        <p>For anyone planning an app. Bough answers one question well, and the case study shows every choice behind it.</p>
        <p className="cue" aria-live="polite">{used ? said.text : 'Slide the $240 coat to a day that works.'}</p>
        <div className="acts"><a className="open" href={DEMO.bough}>Open Bough</a></div>
        <p className="by">Concept by Zaunlabs. Sample money, not advice.</p>
      </div>
      <div className="stage" ref={stage} />
      {at && <div className="fruit" role="slider" tabIndex={0} aria-label="Day to buy the coat" aria-valuemin={1} aria-valuemax={DAYS} aria-valuenow={day + 1} aria-valuetext={`${date(day)}. ${said.text}`} style={{ transform: `translate(${at[0]}px, ${at[1] + 44}px)` }}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag} onKeyDown={keys} />}
    </section>
  )
}
