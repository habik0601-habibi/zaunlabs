import React from 'react'

// TODO: replace each address with the real profile.
export const SOCIALS = [
  {
    name: 'Instagram',
    brand: 'linear-gradient(135deg, #e09a1a, #ee2a7b, #6228d7)',
    href: 'https://instagram.com/zaunlabs',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )
  },
  {
    name: 'Discord',
    brand: '#5865F2',
    href: 'https://discord.gg/zaunlabs',
    icon: (
      <svg viewBox="0 0 127.14 96.36" fill="currentColor" className="w-7 h-7">
        <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,52.8,6.83,77.19,77.19,0,0,0,49.5,0,105.15,105.15,0,0,0,19.06,8.07C-3.8,42.22-3,75.47,19.06,96.36a105.3,105.3,0,0,0,32.22,16.32,77.46,77.46,0,0,0,6.77-11A68.39,68.39,0,0,1,43.2,95.5c1.24-.92,2.45-1.9,3.61-2.91a72.58,72.58,0,0,0,73.1,0c1.16,1,2.37,2,3.61,2.91a68.39,68.39,0,0,1-14.85,6.18,77.46,77.46,0,0,0,6.77,11,105.3,105.3,0,0,0,32.22-16.32C130.66,75.47,131.46,42.22,107.7,8.07ZM42.45,76.56C36.15,76.56,31,70.78,31,63.7s5.15-12.86,11.45-12.86,11.45,5.78,11.45,12.86S48.75,76.56,42.45,76.56Zm42.24,0C78.39,76.56,73.24,70.78,73.24,63.7s5.15-12.86,11.45-12.86,11.45,5.78,11.45,12.86S91,76.56,84.69,76.56Z"/>
      </svg>
    )
  },
  {
    name: 'GitHub',
    brand: '#1B2430',
    href: 'https://github.com/zaunlabs',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    brand: '#0A66C2',
    href: 'https://linkedin.com/company/zaunlabs',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    )
  }
];

/** The line comes out of the send button and ends here. */
export function ConnectWithUs() {
  return (
    <div className="glass social" data-at="social">
      <h2>Connect <span className="gradient-text-blue">With Us</span></h2>
      <ul>
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ '--brand': s.brand }}><i>{s.icon}</i>{s.name}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
