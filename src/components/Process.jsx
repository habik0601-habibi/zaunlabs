import React from 'react'

const STEPS = [
  {
    title: 'Discover & Diagnose', sub: 'Understand first, automate second.',
    list: ["We learn how your business actually works: goals, constraints, handoffs, and what a 'win' looks like.", 'We map your tech stack and where data lives: CRMs, inboxes, spreadsheets, internal tools.', "We audit processes to find real bottlenecks and decide what should and shouldn't be automated."],
  },
  {
    title: 'Design, Build & Validate', sub: 'Custom solutions, tested before launch.',
    list: ["We prioritize high-impact opportunities and decide where AI helps, and where it doesn't.", 'We design and build custom workflows, test different approaches on real data, and explain our choices in plain language.', 'We run evaluations in a real-world environment before full rollout.'],
  },
  {
    title: 'Launch, Monitor & Optimize', sub: 'Continuous improvement, not a one-off project.',
    list: ['We launch into production with clear success metrics and safeguards.', 'We monitor performance, collect feedback from your team and customers, and fix issues quickly.', 'We continuously refine prompts, logic, and models so the system improves as your business evolves.'],
  },
]

/** The line draws each step: round and round to look, a square to build, and up to launch. */
export default function Process() {
  return (
    <section id="process" className="part process">
      <h2>Look closely, build it, send it up</h2>
      <p className="lead">A methodical, low-risk approach that starts with understanding your business, not jumping straight into tools.</p>
      <div className="track" data-at="track" />
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} data-at={`col${i + 1}`}>
            <div className="head"><span className="glyph" /><h3 data-at={`step${i + 1}`}>{s.title}</h3></div>
            <div className="glass">
              <p className="sub">{s.sub}</p>
              <ul>{s.list.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
