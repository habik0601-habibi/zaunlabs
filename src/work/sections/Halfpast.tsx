import { useMemo, useState } from 'react'
import { DEMO } from '../config'
import { Drawn, useBox, useLine } from '../line/Scene'
import { town } from '../line/shapes'

export function Halfpast() {
  const { section, stage, box } = useBox(), [cut, setCut] = useState(false), map = useMemo(() => box && town(box), [box])
  const line = useMemo(() => map && map.way(cut), [map, cut]), cord = useLine(box, line, cut ? 'round' : 'usual')
  return (
    <section id="halfpast" className="halfpast" ref={section}>
      {box && map && <svg className="line" aria-hidden="true">
        <svg y={map.top} width="100%" height={box.H - map.top}><g transform={`translate(0 ${-map.top})`}>
          <path className="water" d={`M-20 ${box.H * 0.68}C${box.W * 0.25} ${box.H * 0.5} ${box.W * 0.55} ${box.H * 0.98} ${box.W + 20} ${box.H * 0.66}`} />
          <path className="road" d={[...map.across.map((y) => `M0 ${y}H${box.W}`), ...map.down.map((x) => `M${x} 0V${box.H}`)].join('')} />
        </g></svg></svg>}
      <Drawn at={cord.ref} section={section} />
      {map && <>{map.stops.map(([x, y], i) => <i key={i} className="stop" style={{ left: x, top: y }} />)}
        <button className={cut ? 'van out solve' : 'van solve'} style={{ left: map.van[0], top: map.van[1] }} aria-pressed={cut} aria-label="Stop van 4" onClick={() => setCut(!cut)}>4</button></>}
      <div className="words">
        <h2>Deliveries that recover</h2>
        <p>For fleets, couriers and field teams. When something breaks, the day is planned again in seconds, and you see who is affected.</p>
        <p className="cue" aria-live="polite">{cut ? 'Van 4 has stopped. The route moved one street over, and every stop is still covered.' : 'Tap van 4 to stop it.'}</p>
        <div className="acts"><a className="open" href={DEMO.halfpast}>Open Halfpast</a>{cut && <button className="quiet undo" onClick={() => setCut(false)}>Start it again</button>}</div>
        <p className="by">Concept by Zaunlabs</p>
      </div>
      <div className="stage" ref={stage} />
    </section>
  )
}
