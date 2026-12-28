import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Services from './components/Services'
import Integrations from './components/Integrations'
import Process from './components/Process'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Thread } from './components/Thread'
import './home.css'

/** Glass catches the light where the pointer is. */
const shine = (e) => {
  const pane = e.target.closest?.('.glass')
  if (!pane || e.pointerType === 'touch') return
  const r = pane.getBoundingClientRect()
  pane.style.setProperty('--x', `${e.clientX - r.left}px`); pane.style.setProperty('--y', `${e.clientY - r.top}px`)
}

export default function App() {
  // Links from the work page (/#contact) arrive before the sections exist, so go there once they do.
  useEffect(() => {
    if (window.location.hash.length > 1) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="font-sans selection:bg-blue-400 selection:text-white">
      <Navbar />
      {/* Thread draws one line through all of these. Each marks where the line goes with data-at. */}
      <main className="home" onPointerMove={shine}>
        <Hero />
        <Work />
        <Services />
        <Integrations />
        <Process />
        <About />
        <Testimonials />
        <Contact />
        <Thread />
      </main>
      <Footer socials={false} />
    </div>
  )
}
