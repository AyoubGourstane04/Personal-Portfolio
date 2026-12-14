import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowUpRight, Send } from 'lucide-react'
import { email, github, linkedin } from '../profile'

const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template,
  VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env

function ContactForm() {
  const [status, setStatus] = useState('')
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      await emailjs.send(service, template, Object.fromEntries(new FormData(form)), { publicKey })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }
  return <form onSubmit={submit}>
    <label>Name<input name="name" autoComplete="name" required /></label>
    <label>Email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Message<textarea name="message" rows="4" required /></label>
    <button disabled={status === 'sending'} className="primary">
      {status === 'sending' ? 'Sending…' : 'Send message'} <Send />
    </button>
    <div role="status">
      {status === 'sent' && 'Thanks! Your message was sent.'}
      {status === 'failed' && 'Sending failed. Please use the email link to reach me directly.'}
    </div>
  </form>
}

export function Contact() {
  return <section id="contact" className="split">
    <div>
      <h2>Get in touch<span>.</span></h2>
      <p>I’m looking for a four- to six-month final-year internship (PFE) starting in February 2027. I’d love to hear about opportunities in backend or full-stack development.</p>
      <a className="address" href={'mailto:' + email}>{email} <ArrowUpRight /></a>
      <div className="links">
        <a href={github}>GitHub <ArrowUpRight /></a>
        <a href={linkedin}>LinkedIn <ArrowUpRight /></a>
        <a href="tel:+212603145211">+212 603 145211</a>
      </div>
    </div>
    {service && template && publicKey && <ContactForm />}
  </section>
}
