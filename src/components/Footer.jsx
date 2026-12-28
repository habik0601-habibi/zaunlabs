import React from 'react'
import { SOCIALS } from './ui/connect-with-us'

export default function Footer({ home = '', socials = true }) {
  const links = [
    ['Our work', '/work/'], ['Services', `${home}#services`], ['Our process', `${home}#process`],
    ['About us', `${home}#about`], ['Testimonials', `${home}#testimonials`], ['Contact', `${home}#contact`],
  ]
  const quiet = 'text-blue-100/80 hover:text-white transition-colors'

  return (
    <footer className="relative font-sans text-[17px] text-blue-100/80" style={{ background: 'linear-gradient(180deg, #0D2851 0%, #08172E 100%)' }}>
      <div className="mx-auto max-w-[1216px] px-6 lg:px-8 min-[1392px]:px-0 py-14 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <img src="/logo_icon_white.png" alt="Zaunlabs" className="h-20 w-auto" />
            <p className="mt-6 max-w-[24em] leading-relaxed">A boutique agency for high-performance web apps and AI automation systems.</p>
            <a href="mailto:hello@zaunlabs.dev" className="mt-3 inline-flex min-h-[44px] items-center font-bold text-white hover:underline underline-offset-4">hello@zaunlabs.dev</a>
          </div>
          <ul className={`grid grid-cols-2 content-start ${socials ? 'md:grid-cols-1' : 'md:col-span-2'}`}>
            {links.map(([name, href]) => <li key={name}><a href={href} className={`inline-flex min-h-[40px] items-center ${quiet}`}>{name}</a></li>)}
          </ul>
          {socials && <ul className="grid grid-cols-2 md:grid-cols-1 content-start">
            {SOCIALS.map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[40px] items-center gap-3 [&_svg]:h-5 [&_svg]:w-5 ${quiet}`}>{s.icon}{s.name}</a></li>)}
          </ul>}
        </div>
        <p className="mt-14 text-[15px]">© {new Date().getFullYear()} Zaunlabs. Created with precision.</p>
      </div>
    </footer>
  )
}
