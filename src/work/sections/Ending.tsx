import { useMemo } from 'react'
import { CONTACT } from '../config'
import { Drawn, useBox, useLine } from '../line/Scene'
import { cord as shape, PLUG } from '../line/shapes'

export function Ending() {
  const { section, stage, box } = useBox(), c = useMemo(() => box && shape(box), [box]), cord = useLine(box, c && c.line, 'rest')
  return (
    <section className="ending" ref={section}>
      <Drawn at={cord.ref} section={section} />
      <div className="words"><h2>What should we build for you?</h2><p>Tell us what takes your team too long, or what you wish your customers could do.</p></div>
      <div className="stage" ref={stage} />
      {c && <a className="plug" href={CONTACT} style={{ left: c.left, top: c.y - PLUG.h / 2, width: PLUG.w, height: PLUG.h }}>Tell us what you need</a>}
      <p className="note">Ivy, Quarterlight, Halfpast, Bough and Squall are made-up brands. The work is ours.</p>
    </section>
  )
}
