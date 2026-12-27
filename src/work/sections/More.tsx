import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { path } from '../line/flow'
import { calm } from '../line/Scene'
import { PHONE, weave, type Span } from '../line/shapes'

interface Job { id: string; name: string; text: string; note: string; link: string; to?: string }
const GROUPS: { title: string; jobs: Job[] }[] = [
  { title: 'Brands you can play with', jobs: [
    { id: 'squall', name: 'Squall', text: 'An energy drink with four kinds of weather. Click the sky for lightning, or drag the can to spin it.', note: 'A made-up brand', link: 'Open Squall' },
    { id: 'protecto', name: 'Protecto', text: 'Moisturizer, lotion and sunscreen in one tube. Move the sun, then rub the cream in.', note: 'Product website', link: 'Open Protecto' },
    { id: 'ceris', name: 'Ceris', text: 'Skincare made by five pharmacists. Press the pearl, poke the marshmallows, fill the bag.', note: 'Our redesign idea. The official store is ceris.store', link: 'Open the redesign' },
    { id: 'studyarc', name: 'StudyArc', text: 'Logo, print and website for a consultancy that helps students in Pakistan study abroad.', note: 'Live at studyarcedu.com', link: 'Visit StudyArc', to: 'https://studyarcedu.com' },
  ] },
  { title: 'See it before it’s real', jobs: [
    { id: 'seatview', name: 'SeatView', text: 'Walk around a stadium, a cinema or a plane in 3D, sit in the exact seat and check the view before you book it.', note: 'A demo. Nothing is charged', link: 'Pick a seat' },
    { id: 'roomsense', name: 'RoomSense', text: 'Turn a sofa in 3D, see if it fits your room and gets through the door, then get a delivery price.', note: 'University project. The shops are made up', link: 'Visit RoomSense', to: 'https://ar-furniture-liard.vercel.app' },
    { id: 'signal-iq', name: 'Signal-IQ', text: 'Traffic lights that watch the queue, decide who goes next and clear the way for an ambulance.', note: 'Final-year university project, shown in simulation', link: 'See the full screen', to: '/work/shots/signal-iq.webp' },
  ] },
  { title: 'Software that runs the day', jobs: [
    { id: 'drive', name: 'SDK driving school', text: 'One calendar for every instructor. Learners book and pay online, and the office sees who still needs a teacher.', note: 'Built for SDK Driving School. This demo uses a made-up school', link: 'Open the scheduler' },
    { id: 'abn', name: 'ABN Attendance', text: 'Staff check in by phone. The office network, the location and a selfie have to back it up.', note: 'Built for ABN Overseas Education. Staff only, so here is a short film', link: 'Watch the film', to: '/work/abn/film.mp4' },
    { id: 'physiomed', name: 'PhysioMed', text: 'Stock, orders, gate passes, deliveries, invoices and profit for a medical supplier, in one place.', note: 'Best on a computer. Names and numbers are samples', link: 'Open PhysioMed' },
    { id: 'dealdesk', name: 'DealDesk Pro', text: 'Type in a car deal and the invoice writes itself, with sales tax worked out for each Canadian province.', note: 'Sample deal', link: 'Write an invoice' },
  ] },
  { title: 'Courts booked without a call', jobs: [
    { id: 'futsal', name: 'FutsalConnect', text: 'Players pick a free slot. Owners get the calendar, the customers, the money and the busy hours.', note: 'Courts, bookings and reviews are samples', link: 'Book a court' },
    { id: 'padel', name: 'PadelConnect', text: 'The same booking engine, dressed for padel clubs.', note: 'Courts, bookings and reviews are samples', link: 'Open PadelConnect' },
    { id: 'campus', name: 'CUI Futsal Court', text: 'Students ask for a slot, then two offices approve it. Miss one and you sit out for two weeks.', note: 'Designed for COMSATS University Islamabad. Names are samples', link: 'Try each role' },
  ] },
]

export function More() {
  const section = useRef<HTMLElement>(null), cord = useRef<SVGPathElement>(null), [box, setBox] = useState<{ W: number; H: number; phone: boolean; groups: Span[] } | null>(null)
  useLayoutEffect(() => {
    const s = section.current!, read = () => {
      const o = s.getBoundingClientRect(), groups = [...s.querySelectorAll('.group')].map((g): Span => { const r = g.getBoundingClientRect(); return [r.top - o.top, r.bottom - o.top] })
      const next = { W: o.width, H: o.height, phone: innerWidth < PHONE, groups }
      setBox((was) => (JSON.stringify(was) === JSON.stringify(next) ? was : next))
    }
    read()
    const watch = new ResizeObserver(read)
    watch.observe(s, { box: 'border-box' }); s.querySelectorAll('.group').forEach((g) => watch.observe(g))
    return () => watch.disconnect()
  }, [])
  const line = useMemo(() => box && weave(box.W, box.H, box.phone, box.groups), [box])

  // This section is many screens tall, so the line is drawn down to wherever the visitor has reached.
  const far = useRef(0)
  useEffect(() => {
    if (!line) return
    const draw = () => {
      const p = cord.current!, down = innerHeight * 0.78 - section.current!.getBoundingClientRect().top, last = line.pts.length - 1
      let i = 0
      while (i < last && line.pts[i][1] <= down) i++
      far.current = calm() ? 1 : Math.max(far.current, i / last)
      p.style.visibility = far.current ? '' : 'hidden'
      if (far.current < 1) p.setAttribute('stroke-dasharray', `${far.current} 2`)
      else p.removeAttribute('stroke-dasharray')
    }
    draw(); addEventListener('scroll', draw, { passive: true })
    return () => removeEventListener('scroll', draw)
  }, [line])

  return (
    <section id="more" className="more" ref={section}>
      <svg className="line" aria-hidden="true">{line && <path ref={cord} className="cord" pathLength={1} d={path(line.pts)} />}</svg>
      <div className="words"><h2>There’s more on the line</h2><p>Fourteen more projects, from a stadium you can sit in to the software behind a driving school.</p></div>
      {GROUPS.map((g) => (
        <div className="group" key={g.title}>
          <h3>{g.title}</h3>
          <div className={`jobs of-${g.jobs.length}`}>
            {g.jobs.map((j) => { const to = j.to ?? `/work/${j.id}/`; return (
              <article key={j.id}>
                <a className="shot" href={to} tabIndex={-1} aria-hidden="true"><img src={`/work/shots/${j.id}.webp`} alt="" loading="lazy" /></a>
                <h4>{j.name}</h4><p>{j.text}</p><p className="fine">{j.note}</p>
                <a className="quiet" href={to} aria-label={`${j.link} (${j.name})`}>{j.link}</a>
              </article>) })}
          </div>
        </div>
      ))}
    </section>
  )
}
