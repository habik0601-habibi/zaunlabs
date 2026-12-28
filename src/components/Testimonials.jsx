import React from 'react'

// PLACEHOLDER: stock portraits. Replace with real client photos and quotes when available.
const PEOPLE = ['men/32', 'women/44', 'men/46', 'women/68', 'men/75', 'women/65', 'men/54']

export default function Testimonials() {
  return (
    <section id="testimonials" className="part people">
      <div className="pegs" data-at="pegs">
        {PEOPLE.map((p, i) => <img key={p} data-peg src={`https://randomuser.me/api/portraits/${p}.jpg`} alt="" loading="lazy" style={{ '--i': i, '--lean': `${[-5, 3, -2, 4, -4, 2, 5][i]}deg` }} />)}
      </div>
      <div className="glass quote">
      <h2>Trusted by the businesses we’ve built for</h2>
      <p className="lead">We ship high-performance web applications and autonomous AI workflows that capture leads and cut manual work.</p>
      <a className="link mt-4" href="/work/">See our work</a>
      </div>
    </section>
  )
}
