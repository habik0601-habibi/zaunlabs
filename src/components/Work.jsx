import React, { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './work.css'

// One line runs through all five panels. It enters and leaves each at the same height,
// so it stays joined however wide a panel is. Drawn around y = 0, x from 0 to 118.
const FAR = 'M-3000 0'
const PROJECTS = [
  {
    id: 'ivy', name: 'Ivy', kind: 'AI receptionist', open: 'Call Ivy',
    text: 'She answers the phone, finds a free slot and books the visit.',
    alt: 'Ivy booking a dental visit into the week’s calendar',
    paint: '#f4aba9', ink: '#3a0f24', on: '#fff', line: '#3a0f24',
    path: 'H4C18 0 14 14 22 28C40 66 80 66 98 28C106 14 102 0 116 0H3000',
  },
  {
    id: 'invoices', name: 'Invoices', kind: 'Paperwork on autopilot', open: 'Open the invoices',
    text: 'It reads each supplier bill, catches the wrong ones and files the rest.',
    alt: 'Five supplier invoices laid out to be read and checked',
    paint: '#c7d0d4', ink: '#1c2e8c', on: '#fff', line: '#c62b1b',
    path: 'H60C132 0 132 -56 62 -56C-6 -56 -6 0 64 0H3000',
    extra: <text x="62" y="-20" textAnchor="middle" fontSize="23" fontWeight="700" fill="#1c2e8c">$264</text>,
  },
  {
    id: 'quarterlight', name: 'Quarterlight', kind: '3D property site', open: 'Open Quarterlight',
    text: 'Buyers move the sun around a tower and choose a home by its light.',
    alt: 'A residential tower in 3D with a slider for the time of day',
    paint: 'linear-gradient(#263a6b, #625a86 66%, #c96a50)', ink: '#fff', on: '#263a6b', line: '#ffcb66',
    path: 'H4A57 57 0 0 1 118 0H3000',
    extra: <circle cx="101" cy="-41" r="17" fill="#ffe2a0" />,
  },
  {
    id: 'halfpast', name: 'Halfpast', kind: 'Delivery control room', open: 'Open Halfpast',
    text: 'Stop a van and watch the whole day get planned again in seconds.',
    alt: 'Twelve delivery vans on a live city map',
    paint: '#e9ece6', ink: '#17212e', on: '#fff', line: '#1f5fd6',
    path: 'H8Q18 0 18 -10V-28Q18 -38 28 -38H52Q62 -38 62 -48V-66Q62 -76 72 -76H98Q108 -76 108 -66V-10Q108 0 118 0H3000',
    extra: <><circle cx="40" cy="-38" r="7" fill="#fff" stroke="#1f5fd6" strokeWidth="4" /><circle cx="108" cy="-38" r="16" fill="#1f5fd6" stroke="#fff" strokeWidth="4" /><text x="108" y="-32" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">4</text></>,
  },
  {
    id: 'bough', name: 'Bough', kind: 'Money app design', open: 'Open Bough',
    text: 'It answers one question well: can I buy this, and when?',
    alt: 'A phone showing a month of money drawn as a branch',
    paint: '#fff', ink: '#46291b', on: '#fff', line: '#46291b',
    path: 'H2C14 0 16 -32 30 -34C44 -36 46 -14 58 -18C74 -24 74 -64 88 -66C104 -68 102 0 118 0H3000',
    extra: <><path d="M88 -66C84 -84 92 -98 110 -102C112 -84 106 -72 88 -66Z" fill="#fff" stroke="#46291b" strokeWidth="3" /><path d="M36 -34V-18" stroke="#46291b" strokeWidth="3" /><circle cx="36" cy="-6" r="13" fill="#f0561d" /></>,
  },
]

export default function Work() {
  const [open, setOpen] = useState(0)

  return (
    <section id="work" className="py-16 sm:py-24 md:py-28 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #D6ECFF 0%, #f4f9ff 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#003366] tracking-tight mb-4 sm:mb-6">
            Try our work before you hire us
          </h2>
          <p className="text-base sm:text-lg text-[#004070]/80 max-w-2xl mx-auto leading-relaxed">
            Five demos, all working. Open one and use it, no sign-up needed.
          </p>
        </div>

        <ul className="work-row">
          {PROJECTS.map((p, i) => (
            <li
              key={p.id}
              className={open === i ? 'work-panel is-open' : 'work-panel'}
              style={{ background: p.paint, color: p.ink }}
              onMouseEnter={() => setOpen(i)}
            >
              <svg className="work-line" aria-hidden="true">
                <g transform="translate(9 116)">
                  <path d={FAR + p.path} fill="none" stroke={p.line} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                  {p.extra}
                </g>
              </svg>
              <div className="work-name">
                <h3>{p.name}</h3>
                <p>{p.kind}</p>
              </div>
              <div className="work-more">
                <p>{p.text}</p>
                <a href={`/work/${p.id}/`} style={{ background: p.ink, color: p.on }}>{p.open}</a>
              </div>
              <img src={`/work/shots/${p.id}.webp`} alt={p.alt} width="1000" height="716" loading="lazy" />
              <button type="button" className="work-cover" aria-expanded={open === i} aria-label={`Show ${p.name}`} onClick={() => setOpen(i)} />
            </li>
          ))}
        </ul>

        <div className="mt-10 sm:mt-12 flex flex-col items-center gap-4 text-center">
          <a
            href="/work/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white
                       shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #005498, #0077cc)' }}
          >
            See the full portfolio <ArrowUpRight className="w-4 h-4" />
          </a>
          <p className="text-sm text-[#004070]/80">These five are our own concepts. The full portfolio has fourteen more projects.</p>
        </div>
      </div>
    </section>
  )
}
