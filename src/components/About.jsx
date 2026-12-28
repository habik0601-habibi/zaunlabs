import React from 'react'
import { ParticleTextEffect } from './ui/interactive-text-particle'

const POINTS = [
  ['Founders who write code', 'You speak directly with the engineers building your solution. No non-technical project managers acting as middlemen.'],
  ['Remote-first, global reach', 'Operating remote-first across time zones, collaborating seamlessly with startups and SMEs across the US, Europe, and Asia.'],
  ['Agile and outcome driven', 'We prioritize working software, fast iterations, and measurable client results over lengthy corporate slide decks.'],
]

export default function About() {
  return (
    <section id="about" className="part about">
      <div>
        <h2>Small team of <span className="whitespace-nowrap">hands-on</span> builders. Big technical impact.</h2>
        <p className="lead">
          Zaunlabs was founded by a small team of developer-enthusiasts and computer science practitioners. We got tired of
          watching businesses get oversold bloated software templates by agencies with massive overheads.
        </p>
        <p>
          When you work with Zaunlabs, you get direct access to the developers crafting your React applications and training
          your AI agents. We keep our client count intentionally small so every project receives senior-level attention.
        </p>
        <div className="acts"><span className="free">Available for work</span><a className="link" href="#contact">Get in touch now</a></div>
      </div>
      <div>
        <div className="logo">
          <ParticleTextEffect text="ZAUNLABS" colors={['005498', '1E6FBF', '4A90D9', '38BDF8', '10B981']} imageSrc="/logo_icon_blue.png"
            imageScale={1.45} imageGap={0.3} particleDensity={3} animationForce={70} fontScale={0.4} />
        </div>
        <dl data-at="points">{POINTS.map(([title, text]) => <div className="glass" key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </section>
  )
}
