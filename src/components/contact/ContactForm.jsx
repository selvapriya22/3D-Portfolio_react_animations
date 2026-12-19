import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { AlertCircle, CheckCircle2, Loader2, RotateCcw, Send } from 'lucide-react'
import { personalData } from '../../data/personalData'
import GlassCard from '../common/GlassCard'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isConfiguredEmail = (value) =>
  typeof value === 'string' && value.trim().length > 0 && !value.trim().startsWith('TODO:')

const sendButtonVariants = {
  rest: { y: 0, z: 0, boxShadow: '0 4px 14px rgba(34, 211, 238, 0.18)' },
  hover: {
    y: -2,
    z: 6,
    boxShadow: '0 10px 24px rgba(34, 211, 238, 0.3)',
    transition: { type: 'spring', stiffness: 320, damping: 22 },
  },
  tap: { y: 1, z: 0, scale: 0.98 },
  sending: { y: 0, z: 0 },
  success: { y: 0, z: 0 },
}

const sendIconVariants = {
  rest: { x: 0, z: 0 },
  hover: { x: 3, z: 4, transition: { type: 'spring', stiffness: 320, damping: 18 } },
}

function validateForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

function ContactForm() {
  const prefersReducedMotion = useReducedMotion()
  const [values, setValues] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const hasFallbackEmail = isConfiguredEmail(personalData.email)

  const handleClear = () => {
    setValues({ name: '', email: '', message: '', botcheck: '' })
    setErrors({})
    setStatus('idle')
    setStatusMessage('')
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (status !== 'idle') {
      setStatus('idle')
      setStatusMessage('')
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (values.botcheck) {
      setStatus('success')
      setStatusMessage('Thank you! Your message has been received.')
      return
    }

    const validationErrors = validateForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      setStatus('error')
      setStatusMessage(
        'Contact form service is not configured yet (missing VITE_WEB3FORMS_ACCESS_KEY).',
      )
      return
    }

    setStatus('submitting')
    setStatusMessage('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          subject: `Portfolio inquiry from ${values.name.trim()}`,
          botcheck: values.botcheck,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus('success')
        setStatusMessage('Thank you for reaching out! Your message has been sent.')
        setValues({ name: '', email: '', message: '', botcheck: '' })
        setErrors({})
      } else {
        throw new Error(data.message || 'Unable to send message right now.')
      }
    } catch {
      setStatus('error')
      setStatusMessage('Could not send your message via the form right now.')
    }
  }

  const inputBaseClasses =
    'w-full rounded-xl border bg-navy-950/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 transition-colors focus:outline-none'
  const sendButtonState =
    status === 'submitting' ? 'sending' : status === 'success' ? 'success' : 'rest'

  return (
    <GlassCard>
      <form noValidate onSubmit={handleSubmit} className="space-y-5">

        <input
          type="checkbox"
          name="botcheck"
          checked={Boolean(values.botcheck)}
          onChange={(e) => setValues((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-200">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your name"
            className={`${inputBaseClasses} ${
              errors.name
                ? 'border-rose-400/70 focus:border-rose-400'
                : 'border-surface-border focus:border-cyan-400'
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-300">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-200">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@example.com"
            className={`${inputBaseClasses} ${
              errors.email
                ? 'border-rose-400/70 focus:border-rose-400'
                : 'border-surface-border focus:border-cyan-400'
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-300">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-sm font-medium text-slate-200"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            placeholder="Write your message here..."
            className={`${inputBaseClasses} resize-y ${
              errors.message
                ? 'border-rose-400/70 focus:border-rose-400'
                : 'border-surface-border focus:border-cyan-400'
            }`}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-300">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <motion.button
            type="submit"
            disabled={status === 'submitting'}
            initial="rest"
            animate={sendButtonState}
            whileHover={
              status === 'idle' && !prefersReducedMotion ? 'hover' : undefined
            }
            whileTap={status === 'idle' && !prefersReducedMotion ? 'tap' : undefined}
            variants={sendButtonVariants}
            style={{ transformStyle: 'preserve-3d' }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            {status === 'submitting' ? (
              <>
                <span className="relative h-4 w-4">
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                      animate={{ x: 15, y: -8, rotate: 24, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeIn' }}
                      className="absolute inset-0"
                    >
                      <Send size={16} />
                    </motion.span>
                  )}
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                </span>
                <span>Sending...</span>
              </>
            ) : status === 'success' ? (
              <>
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                  className="inline-flex"
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                </motion.span>
                <span>Message Sent</span>
              </>
            ) : (
              <>
                <motion.span variants={sendIconVariants} className="inline-flex">
                  <Send size={16} aria-hidden="true" />
                </motion.span>
                <span>Send Message</span>
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            onClick={handleClear}
            disabled={status === 'submitting'}
            whileTap={!prefersReducedMotion ? { y: 1, scale: 0.97 } : undefined}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-surface-border bg-navy-900/60 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Clear Form</span>
          </motion.button>
        </div>

        <div aria-live="polite" className="min-h-6">
          {status === 'success' && (
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p>{statusMessage}</p>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3.5 text-sm text-rose-200">
              <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-1">
                <p>{statusMessage}</p>
                {hasFallbackEmail ? (
                  <p>
                    You can email me directly at{' '}
                    <a
                      href={personalData.socialLinks.email}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-cyan-300 underline hover:text-cyan-200"
                    >
                      {personalData.email}
                    </a>
                    .
                  </p>
                ) : (
                  <p className="text-xs text-rose-200/80">
                    Add your email in <code>src/data/personalData.js</code> to enable the direct
                    Gmail compose link.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </form>
    </GlassCard>
  )
}

export default ContactForm
