import { useMemo, useState } from 'react'
import { DEMO } from '../config'
import { Drawn, useBox, useLine } from '../line/Scene'
import { paper, pen, TILT } from '../line/shapes'

const ROWS = [{ item: 'Bread flour', usd: 180 }, { item: 'Rye flour', usd: 64 }], CHARGED = 264
const SUM = ROWS.reduce((n, r) => n + r.usd, 0)

export function Invoices() {
  const { section, stage, box } = useBox(), [tap, setTap] = useState<string | null>(null), found = tap === 'total'
  const line = useMemo(() => box && pen(box, found), [box, found]), cord = useLine(box, line, found ? 'ring' : 'rest'), p = box && paper(box)
  return (
    <section id="invoices" className="invoices" ref={section}>
      {p && <div className="paper" style={{ left: p.x, top: p.y, width: p.w, height: p.h, transform: `rotate(${TILT}deg)` }}>
        <b>Penn Street Flour</b><span>Invoice 1187</span>
        <ul>{ROWS.map((r) => <li key={r.item}>{r.item}<button onClick={() => setTap(r.item)}>${r.usd}</button></li>)}
          <li className="total">Total<button onClick={() => setTap('total')}>${CHARGED}</button></li></ul>
      </div>}
      <Drawn at={cord.ref} section={section} />
      <div className="words">
        <h2>Invoices that check themselves</h2>
        <p>For any business still reading supplier bills by hand. It reads each one, checks the sums, prices and bank details, and files the good ones.</p>
        <p className="cue" aria-live="polite">{found ? `Caught it. $${ROWS[0].usd} and $${ROWS[1].usd} make $${SUM}, so this bill is $${CHARGED - SUM} too high.` : tap ? `The ${tap.toLowerCase()} is fine. Try adding the numbers up.` : 'One number is wrong. Tap it.'}</p>
        <div className="acts"><a className="open" href={DEMO.invoices}>Open the invoices</a>{found && <button className="quiet undo" onClick={() => setTap(null)}>Start again</button>}</div>
        <p className="by">Concept by Zaunlabs</p>
      </div>
      <div className="stage" ref={stage} />
    </section>
  )
}
