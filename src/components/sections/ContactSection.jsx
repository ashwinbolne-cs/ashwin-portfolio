import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import {
  CONTACT,
  CONTACT_FORM,
  CONTACT_SOCIAL_LINKS,
} from '../../data/contact'
import {
  MOTION_DURATION,
  MOTION_EASE,
  getInteractiveMotion,
} from '../../lib/motion'
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SUCCESS_DISPLAY_MS = 5000

const INITIAL_FORM_VALUES = {
  name: '',
  email: '',
  message: '',
  _honey: '',
}

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function validateForm(values) {
  const errors = {}
  const name = cleanString(values.name)
  const email = cleanString(values.email)
  const message = cleanString(values.message)

  if (!name) {
    errors.name = 'Please enter your name.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!message) {
    errors.message = 'Please enter a message.'
  }

  return errors
}

function SocialIcon({ id }) {
  if (id === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    )
  }

  if (id === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10.22H5.67V18h2.67v-7.78ZM7 6.08a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1Zm11.33 7.55c0-2.46-1.31-3.6-3.06-3.6-1.41 0-2.04.78-2.39 1.32v-1.13h-2.66c.03.75 0 7.78 0 7.78h2.66v-4.35c0-.23.02-.47.09-.63.18-.47.61-.95 1.32-.95.93 0 1.31.72 1.31 1.77V18H18.33v-4.37Z" />
      </svg>
    )
  }

  if (id === 'x') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    )
  }

  return <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
}

/**
 * Contact section combining verified contact details with an accessible,
 * validated inquiry form ready for backend/email integration.
 */
export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, -1)
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }

  const [values, setValues] = useState(INITIAL_FORM_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const successTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        window.clearTimeout(successTimerRef.current)
      }
    }
  }, [])

  const fieldRefs = useRef({
    name: null,
    email: null,
    message: null,
  })

  const emailValue = cleanString(CONTACT.email?.value)
  const emailHref =
    cleanString(CONTACT.email?.href) ||
    (emailValue ? `mailto:${emailValue}` : '')
  const emailPlaceholder =
    cleanString(CONTACT.email?.placeholder) || 'Not listed publicly'
  const location = cleanString(CONTACT.location)
  const formEndpoint = cleanString(CONTACT_FORM.endpoint)
  const profileLinks = CONTACT_SOCIAL_LINKS.filter((item) =>
    Boolean(cleanString(item.url)),
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (errors[name]) {
      const nextErrors = validateForm(nextValues)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }

    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isSubmitting) return

    // Honeypot spam check: silently ignore automated submissions
    if (cleanString(values._honey)) {
      return
    }

    const validationErrors = validateForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before sending.',
      })

      const firstInvalidField = ['name', 'email', 'message'].find(
        (field) => validationErrors[field],
      )
      if (firstInvalidField) {
        fieldRefs.current[firstInvalidField]?.focus()
      }
      return
    }

    setErrors({})

    if (!formEndpoint) {
      setStatus({
        type: 'error',
        message:
          emailHref && emailValue
            ? `Form submission is not configured. Please email me directly at ${emailValue}.`
            : 'Form submission is not configured. Please reach out via GitHub in the meantime.',
      })
      return
    }

    setIsSubmitting(true)
    setStatus({ type: 'idle', message: '' })

    const trimmedName = cleanString(values.name)
    const trimmedEmail = cleanString(values.email)
    const trimmedMessage = cleanString(values.message)

    try {
      const response = await fetch(formEndpoint, {
        method: CONTACT_FORM.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _replyto: trimmedEmail,
          _subject: CONTACT_FORM.subject || 'New Portfolio Contact Message',
          _honey: values._honey,
        }),
      })

      let result = null
      try {
        result = await response.json()
      } catch {
        result = null
      }

      const confirmedSuccess =
        response.ok &&
        (result?.success === true || result?.success === 'true')

      if (!confirmedSuccess) {
        const serverMessage =
          typeof result?.message === 'string' ? result.message.trim() : ''
        throw new Error(
          serverMessage || `Request failed with status ${response.status}`,
        )
      }

      setStatus({ type: 'idle', message: '' })
      setErrors({})
      setShowSuccess(true)

      if (successTimerRef.current) {
        window.clearTimeout(successTimerRef.current)
      }
      successTimerRef.current = window.setTimeout(() => {
        setShowSuccess(false)
        setValues(INITIAL_FORM_VALUES)
        setErrors({})
        setStatus({ type: 'idle', message: '' })
        successTimerRef.current = null
      }, SUCCESS_DISPLAY_MS)
    } catch {
      setStatus({
        type: 'error',
        message:
          emailHref && emailValue
            ? `Unable to send your message right now. Please try again later or email me directly at ${emailValue}.`
            : 'Unable to send your message right now. Please try again later or reach out via GitHub.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputBaseClass =
    'w-full rounded-md border bg-canvas-subtle px-3.5 py-2.5 text-sm text-ink-primary transition-[border-color,box-shadow] duration-200 placeholder:text-ink-muted focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-65'

  const getInputClass = (fieldName) =>
    errors[fieldName]
      ? `${inputBaseClass} border-status-danger focus:border-status-danger focus:ring-status-danger/25`
      : `${inputBaseClass} border-edge-default hover:border-edge-strong focus:border-accent-emerald-bright focus:ring-accent-emerald/25`

  return (
    <Section
      id="contact"
      eyebrow="05 / Contact"
      title="Contact"
      description="Open to meaningful conversations, cybersecurity collaborations, research opportunities, and professional connections."
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <StaggerGroup className="space-y-4 lg:col-span-5">
          <StaggerItem>
            <m.div
              whileHover={cardHover}
              className="holo-panel group space-y-5 p-6"
            >
              <span aria-hidden="true" className="holo-scan-overlay" />
              <div className="relative flex items-center justify-between border-b border-edge-subtle pb-3">
                <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-accent-emerald-bright uppercase">
                  Direct Channels
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-ink-muted">
                  <span
                    aria-hidden="true"
                    className="intel-node-pulse h-1.5 w-1.5 rounded-full bg-accent-emerald-bright"
                  />
                  ONLINE
                </span>
              </div>

              <div className="relative flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium tracking-wide text-ink-muted uppercase">
                    {CONTACT.email?.label || 'Email'}
                  </p>
                  {emailValue && emailHref ? (
                    <a
                      href={emailHref}
                      className="mt-0.5 block text-sm font-medium break-all text-ink-primary transition-colors duration-200 hover:text-accent-emerald-bright"
                    >
                      {emailValue}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                      {emailPlaceholder}
                    </p>
                  )}
                </div>
              </div>

              {location && (
                <div className="relative flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-edge-violet bg-accent-teal-soft text-accent-teal-bright transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-wide text-ink-muted uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-ink-primary">
                      {location}
                    </p>
                  </div>
                </div>
              )}
            </m.div>
          </StaggerItem>

          {profileLinks.length > 0 && (
            <StaggerItem>
              <m.div
                whileHover={cardHover}
                className="holo-panel group space-y-3.5 p-6"
              >
                <span aria-hidden="true" className="holo-scan-overlay" />
                <p className="relative font-mono text-[11px] font-medium tracking-[0.08em] text-accent-teal-bright uppercase">
                  Connect
                </p>
                <div className="relative flex flex-wrap gap-2.5">
                  {profileLinks.map((item, index) => {
                    const url = cleanString(item.url)
                    const key = item.id || item.label || index

                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.label} (opens in a new tab)`}
                        className="group/link inline-flex items-center gap-2 rounded-md border border-edge-default bg-canvas-subtle/90 px-3.5 py-2 text-xs font-medium text-ink-secondary transition-[border-color,background-color,color,box-shadow,transform] duration-200 hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-ink-primary hover:shadow-glow-blue motion-safe:hover:-translate-y-0.5"
                      >
                        <SocialIcon id={item.id} />
                        <span>{item.label}</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-accent-emerald-bright"
                          aria-hidden="true"
                        />
                      </a>
                    )
                  })}
                </div>
              </m.div>
            </StaggerItem>
          )}
        </StaggerGroup>

        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="holo-panel overflow-hidden">
            {/* Console communication header bar */}
            <div className="flex h-10 items-center justify-between gap-3 border-b border-edge-subtle bg-canvas-subtle/80 px-5">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    showSuccess
                      ? 'bg-accent-emerald-bright shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                      : isSubmitting
                        ? 'intel-node-pulse bg-cyan-400'
                        : status.type === 'error'
                          ? 'bg-status-danger'
                          : 'bg-accent-emerald-bright/85'
                  }`}
                />
                <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink-secondary uppercase">
                  {showSuccess
                    ? 'Transmission Sent'
                    : isSubmitting
                      ? 'Transmitting...'
                      : status.type === 'error'
                        ? 'Validation Required'
                        : 'Message Console'}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-ink-muted">
                HTTPS · TLS
              </span>
            </div>

            <div className="p-6">
            <AnimatePresence mode="wait" initial={false}>
              {showSuccess ? (
                <m.div
                  key="contact-success"
                  role="status"
                  aria-live="polite"
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6 }
                  }
                  transition={{
                    duration: MOTION_DURATION.base,
                    ease: MOTION_EASE,
                  }}
                  className="flex min-h-[308px] flex-col items-center justify-center text-center"
                >
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright shadow-glow-blue">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                    Message sent successfully!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-secondary">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                </m.div>
              ) : (
                <m.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  aria-busy={isSubmitting}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6 }
                  }
                  transition={{
                    duration: MOTION_DURATION.fast,
                    ease: MOTION_EASE,
                  }}
                  className="space-y-4"
                >
            {/* FormSubmit honeypot spam trap */}
            <input
              type="text"
              name="_honey"
              value={values._honey}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Name{' '}
                  <span
                    className="text-accent-emerald-bright"
                    aria-hidden="true"
                  >
                    *
                  </span>
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.name = el
                  }}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={isSubmitting}
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? 'contact-name-error' : undefined
                  }
                  placeholder="Your name"
                  className={getInputClass('name')}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-status-danger"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Email{' '}
                  <span
                    className="text-accent-emerald-bright"
                    aria-hidden="true"
                  >
                    *
                  </span>
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.email = el
                  }}
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={isSubmitting}
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  placeholder="you@example.com"
                  className={getInputClass('email')}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-status-danger"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-ink-secondary"
              >
                Message{' '}
                <span className="text-accent-emerald-bright" aria-hidden="true">
                  *
                </span>
              </label>
              <textarea
                ref={(el) => {
                  fieldRefs.current.message = el
                }}
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSubmitting}
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                placeholder="Write your message..."
                className={`${getInputClass('message')} resize-y`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="flex items-center gap-1.5 text-xs text-status-danger"
                >
                  <AlertCircle
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {status.type !== 'idle' && status.message && (
              <div
                role={status.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs leading-relaxed ${
                  status.type === 'success'
                    ? 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'
                    : status.type === 'error'
                      ? 'border-status-danger/40 bg-status-danger/10 text-status-danger'
                      : 'border-edge-violet bg-accent-teal-soft text-accent-teal-bright'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                ) : status.type === 'error' ? (
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-ink-muted">
                All fields are required.
              </p>

              <m.button
                type="submit"
                disabled={isSubmitting}
                {...buttonMotion}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent-emerald px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-[#f3f5fa] shadow-glow-blue transition-colors duration-200 hover:bg-accent-emerald-bright hover:text-ink-inverse disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </m.button>
            </div>
          </m.form>
              )}
            </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
