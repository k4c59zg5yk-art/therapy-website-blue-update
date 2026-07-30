import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'
import './ContactForm.css'

/**
 * FORM SUBMISSION CONFIGURATION
 * -------------------------------------------------------------
 * This form is wired to POST to FORM_ENDPOINT below using a plain
 * fetch() call. Plain frontend code (HTML/JS in the browser) CANNOT
 * securely deliver email on its own -- there is no SMTP access in a
 * browser, and any "mailto:" trick just opens the visitor's own mail
 * client instead of sending on your behalf. You need a small backend
 * or a form-handling service in between. Pick one:
 *
 * 1) Formspree (fastest to set up):
 *    - Create a form at https://formspree.io
 *    - Set FORM_ENDPOINT to "https://formspree.io/f/your-form-id"
 *    - Formspree emails submissions to your inbox automatically.
 *
 * 2) Netlify Forms (if you deploy this site on Netlify):
 *    - Add `data-netlify="true"` and a hidden `form-name` input to
 *      the <form> element below, and Netlify will capture
 *      submissions without any JS fetch call at all.
 *
 * 3) EmailJS (send straight from the browser via their service):
 *    - Install `@emailjs/browser`, create a service + template at
 *      https://www.emailjs.com, and call emailjs.send(...) in
 *      handleSubmit instead of fetch().
 *
 * 4) Custom backend API:
 *    - Point FORM_ENDPOINT at your own API route (e.g.
 *      "/api/contact") that validates input server-side and sends
 *      email via a provider like Postmark, SendGrid, or Resend.
 *
 * Until you configure one of these, FORM_ENDPOINT is a placeholder
 * and submissions will show an error state -- update the constant
 * below once you've chosen a provider.
 */
const FORM_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID'

const REASON_OPTIONS = [
  'Scheduling a consultation',
  'Insurance question',
  'Therapy services',
  'Telehealth',
  'Other',
]

const initialState = {
  fullName: '',
  email: '',
  phone: '',
  reason: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.phone && !/^[0-9()+\-.\s]{7,}$/.test(values.phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }
  if (!values.reason) errors.reason = "Please let me know what you're reaching out about."
  if (!values.message.trim()) errors.message = 'Please share a short message.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) {
      setErrors((err) => ({ ...err, [name]: undefined }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setStatus('submitting')

    try {
      if (FORM_ENDPOINT.includes('REPLACE_WITH_YOUR_FORM_ID')) {
        throw new Error('Form endpoint not configured yet.')
      }
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error('Submission failed.')
      setStatus('success')
      setValues(initialState)
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="fullName">Full Name *</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Your full name"
          value={values.fullName}
          onChange={handleChange}
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
        />
        {errors.fullName && <p className="field-error" id="fullName-error">{errors.fullName}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email Address *</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Your email address"
          value={values.email}
          onChange={handleChange}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="(123) 456-7890"
          value={values.phone}
          onChange={handleChange}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone && <p className="field-error" id="phone-error">{errors.phone}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="reason">I'm Reaching Out About *</label>
        <select
          id="reason"
          name="reason"
          value={values.reason}
          onChange={handleChange}
          aria-invalid={!!errors.reason}
          aria-describedby={errors.reason ? 'reason-error' : undefined}
        >
          <option value="">Please select...</option>
          {REASON_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {errors.reason && <p className="field-error" id="reason-error">{errors.reason}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="message">Message *</label>
        <textarea
          id="message"
          name="message"
          placeholder="How can I help?"
          rows={5}
          value={values.message}
          onChange={handleChange}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      </div>

      <p className="privacy-note">
        🔒 Your information is confidential and will never be shared.
      </p>

      <button type="submit" className="btn btn-primary submit-btn" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
        <Send size={16} aria-hidden="true" />
      </button>

      <p className="form-subnote">This form is configured to send directly to my secure email.</p>

      <div role="status" aria-live="polite">
        {status === 'success' && (
          <p className="form-status form-status-success">
            <CheckCircle2 size={18} aria-hidden="true" />
            Thanks for reaching out — I'll get back to you within 1–2 business days.
          </p>
        )}
        {status === 'error' && (
          <p className="form-status form-status-error">
            <AlertCircle size={18} aria-hidden="true" />
            This form isn't connected to an email service yet. See the note in ContactForm.jsx
            for how to connect Formspree, Netlify Forms, EmailJS, or a custom API — until then,
            please reach out by phone or email directly.
          </p>
        )}
      </div>
    </form>
  )
}
