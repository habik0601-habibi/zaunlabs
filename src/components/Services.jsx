import React from 'react'
import { Code2, Bot, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { BorderBeamPanel } from './ui/motiq-border-beam-panel'

export default function Services() {
  const services = [
    {
      id: 'web-dev',
      badge: 'Core Offering 01',
      title: 'Web Development & Apps',
      tagline: 'Modern, ultra-fast websites & web applications built to scale and convert.',
      icon: Code2,
      // Comet pair + accent tints, matched to the card's identity
      beamColors: ['#4A90D9', '#38BDF8'],
      iconChip: 'from-blue-500/25 to-blue-400/5 text-blue-200',
      tickColor: 'text-blue-300',
      deliverables: [
        'Custom Business Websites & Landing Pages (React / Next.js / Tailwind)',
        'Interactive Web Applications, Client Portals & Analytics Dashboards',
        'Headless CMS Integrations & Lightning-Fast Speed / SEO Optimization',
      ],
      targetService: 'Web Development',
    },
    {
      id: 'ai-automation',
      badge: 'Core Offering 02',
      title: 'AI Automation & Agents',
      tagline: 'Autonomous AI pipelines & assistants that handle complex business operations 24/7.',
      icon: Bot,
      beamColors: ['#10B981', '#4A90D9'],
      iconChip: 'from-emerald-500/25 to-emerald-400/5 text-emerald-200',
      tickColor: 'text-emerald-300',
      deliverables: [
        'Custom AI Agents (Lead qualification, customer service, automated research)',
        'Workflow Automation (n8n, Make, Zapier, Python scripts & API webhooks)',
        'LLM Chatbots & Document Processing Assistants tuned to your business data',
      ],
      targetService: 'AI Automation & Agents',
    },
  ]

  return (
    <section id="services" className="part services">
      <h2>Two services on one line</h2>
      <p className="lead">We specialize in high-converting web engineering and autonomous AI automation. Take one, or have us join them up.</p>
      <div className="fork" data-at="fork" />
        {/* Service Cards — twin beam panels, side by side */}
        <div className="two">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.id} data-at={service.id === 'web-dev' ? 'web' : 'ai'}>
              <BorderBeamPanel
                className="h-full w-full border-white/10 bg-[rgba(13,40,81,0.82)] p-0
                           backdrop-blur-xl shadow-[0_24px_80px_-24px_rgba(8,23,46,0.8)]"
                beams={2}
                colors={service.beamColors}
                thickness={2}
                radius={24}
                idleSpeed={42}
                hoverSpeed={240}
                glow
              >
                <div className="group flex h-full flex-col justify-between p-6 sm:p-8 md:p-10">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5
                                       text-[10px] font-mono font-medium uppercase tracking-[0.16em] text-blue-300">
                        {service.badge}
                      </span>
                      <div className={`rounded-2xl border border-white/10 bg-gradient-to-br ${service.iconChip}
                                       p-3 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-7 h-7" />
                      </div>
                    </div>

                    <h3 className="!text-white text-xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-blue-100/70 mb-8 leading-relaxed">
                      {service.tagline}
                    </p>

                    <div className="space-y-3 mb-8">
                      <p className="text-[11px] uppercase font-mono font-medium tracking-[0.16em] text-blue-300/60">
                        What's Included:
                      </p>
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className={`w-5 h-5 ${service.tickColor} shrink-0 mt-0.5`} />
                          <span className="text-sm text-blue-100/80 leading-normal">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4
                                  pt-5 border-t border-white/10">
                    <div className="w-full sm:w-auto">
                      <span className="block text-[11px] font-mono text-blue-300/60">Pricing Model</span>
                      <span className="text-sm font-bold text-white">Custom Scope • Get a Quote</span>
                    </div>
                    <a
                      href="#contact"
                      onClick={() => window.dispatchEvent(new CustomEvent('choose-service', { detail: service.targetService }))}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2
                                 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-3
                                 text-sm font-extrabold text-white
                                 shadow-[0_8px_30px_rgba(74,144,217,0.35)]
                                 hover:shadow-[0_10px_40px_rgba(74,144,217,0.55)]
                                 hover:scale-[1.02] active:scale-[0.98]
                                 transition-all duration-300
                                 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                    >
                      Request Quote <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </BorderBeamPanel>
              </div>
            )
          })}
        </div>
    </section>
  )
}
