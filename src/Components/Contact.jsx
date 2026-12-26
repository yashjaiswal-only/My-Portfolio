import { useState } from 'react'
import { email, phone, socials } from '../content'
import Icon from './Icon'

// Apps Script attached to the "Portfolio messages" Google Sheet; it adds one row per message
const FORM_URL = 'https://script.google.com/macros/s/AKfycbwLCMRExq2PDSaUSgmzDUoe3T_0_CKG2nM328dzhCEYIeRPa3nvsmIcGn1rkgqSe6A/exec'

const messages = {
  idle: '',
  sending: '',
  sent: "Message sent. Thanks, I'll get back to you.",
  failed: `That didn't send. Please email me at ${email} instead.`,
}

const Contact = () => {
  const [state, setState] = useState('idle')

  const submit = async event => {
    event.preventDefault()
    const form = event.currentTarget
    setState('sending')
    try {
      const response = await fetch(FORM_URL, { method: 'POST', body: new FormData(form) })
      const result = await response.json()
      if (!result.ok) throw new Error('The message was not saved')
      form.reset()
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div data-reveal>
          <h2>Let's build something worth checking into</h2>
          <p className="lead">Have a role, a project or a hard backend problem? I'd like to hear about it.</p>
          <a className="email" href={`mailto:${email}`}>{email}</a>
          <div className="actions">
            {socials.slice(1, 2).concat(socials[0]).map(({ icon, name, href }) => (
              <a className="button" key={name} href={href} target="_blank" rel="noreferrer"><Icon name={icon} /> {name}</a>
            ))}
            <a className="button quiet" href={`tel:+91${phone}`}>+91 {phone}</a>
          </div>
        </div>
        <form onSubmit={submit} data-reveal style={{ '--delay': '100ms' }}>
          <label>Name<input type="text" name="Name" autoComplete="name" required /></label>
          <label>Email<input type="email" name="email" autoComplete="email" required /></label>
          <label>Message<textarea name="Message" rows="5" /></label>
          <button className="button primary" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status">{messages[state]}</p>
        </form>
      </div>
      <footer className="wrap">
        <p>© {new Date().getFullYear()} Yash Jaiswal</p>
        <ul className="socials">
          {socials.map(({ icon, name, href }) => (
            <li key={name}><a href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}><Icon name={icon} /></a></li>
          ))}
        </ul>
        <a href="#home">Back to top</a>
      </footer>
    </section>
  )
}

export default Contact
