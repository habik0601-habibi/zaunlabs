import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import { SocialConnect } from './components/ui/connect-with-us'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Integrations from './components/Integrations'
import Footer from './components/Footer'

export default function App() {
  // Links from the work page (/#contact) arrive before the sections exist, so go there once they do.
  useEffect(() => {
    if (window.location.hash.length > 1) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen font-sans selection:bg-blue-400 selection:text-white" style={{ background: '#D6ECFF', color: '#0D2851' }}>
      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Single Page Content */}
      <main>
        {/* 1. HOME (Hero) */}
        <Hero />

        {/* 1.5. WORK (the full page is at /work/) */}
        <Work />

        {/* 2. HOW WE WORK / OUR PROCESS */}
        <Process />

        {/* 3. TESTIMONIALS / WHAT OUR CLIENTS SAY */}
        <Testimonials />

        {/* 4. ABOUT */}
        <About />

        {/* 4.5. SOCIAL CONNECT */}
        <SocialConnect />

        {/* 5. SERVICES */}
        <Services />

        {/* 6. CONTACT */}
        <Contact />

        {/* 7. INTEGRATIONS */}
        <Integrations />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
