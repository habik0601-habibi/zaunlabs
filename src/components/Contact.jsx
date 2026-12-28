import React, { useState, useEffect } from 'react'
import { ConnectWithUs } from './ui/connect-with-us'
import { submitContactForm } from '../lib/supabaseClient'

const EMPTY = { name: '', email: '', company: '', service: 'Web Development', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [state, setState] = useState('ready') // ready, sending, sent
  const [error, setError] = useState('')

  useEffect(() => {
    const choose = (e) => setForm((f) => ({ ...f, service: e.detail }))
    window.addEventListener('choose-service', choose)
    return () => window.removeEventListener('choose-service', choose)
  }, [])

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const send = async (e) => {
    e.preventDefault()
    setState('sending'); setError('')
    try {
      const result = await submitContactForm(form)
      // Without its database settings the form has nowhere to send a message, so don't claim that it did.
      if (result.isDemo) throw new Error('This form isn’t connected yet, so your message was not sent. Please use one of the other ways to reach us.')
      setForm(EMPTY); setState('sent')
    } catch (err) {
      setState('ready'); setError(err.message || 'Your message was not sent. Please try again.')
    }
  }

  return (
    <section id="contact" className="part contact">
      <div>
        <h2>Let’s build something extraordinary</h2>
        <p className="lead">Have a project in mind? Fill out the form, or reach our founders directly.</p>
        <ul className="ways glass">
          <li><a href="mailto:hello@zaunlabs.dev">hello@zaunlabs.dev</a><span>We reply within 24 hours</span></li>
          <li><a href="https://wa.me/?text=Hi%20Zaunlabs,%20I'd%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a><span>Calls 9 AM to 6 PM ET, 6 AM to 3 PM PT, 2 to 11 PM UK</span></li>
        </ul>
      </div>
      {state === 'sent' ? (
        <div className="glass" role="status">
          <h3>Message received</h3>
          <p className="lead">We’ll get back to you within 24 hours.</p>
          <button type="button" className="button send mt-8" data-at="send" onClick={() => setState('ready')}>Send another message</button>
        </div>
      ) : (
        <form className="glass" onSubmit={send}>
          <label>Name<input name="name" autoComplete="name" required value={form.name} onChange={set} /></label>
          <label>Email<input type="email" name="email" autoComplete="email" required value={form.email} onChange={set} /></label>
          <label><span>Company <small>(optional)</small></span><input name="company" autoComplete="organization" value={form.company} onChange={set} /></label>
          <label>What do you need?
            <select name="service" value={form.service} onChange={set}>
              <option value="Web Development">Web Development & Apps</option>
              <option value="AI Automation & Agents">AI Automation & Agents</option>
              <option value="Full Scope (Web + AI)">Full Scope (Web + AI)</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </label>
          <label className="full">Message<textarea name="message" rows={5} required placeholder="Describe what you want to build or automate" value={form.message} onChange={set} /></label>
          {error && <p className="error full" role="alert">{error}</p>}
          <button className="button send full" data-at="send" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
        </form>
      )}
      <ConnectWithUs />
    </section>
  )
}
