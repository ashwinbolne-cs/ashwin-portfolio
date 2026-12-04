import { ExternalLink, Mail, MapPin, Send } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { CONTACT, CONTACT_SOCIAL_LINKS } from '../../data/contact'
import { getInteractiveMotion } from '../../lib/motion'
import { Reveal } from '../ui/Reveal'
import Section from '../ui/Section'

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Contact section combining centralized contact links/details with a static
 * responsive inquiry form layout.
 */
export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, -1)

  const emailHref = cleanString(CONTACT.email?.href)
  const emailValue = cleanString(CONTACT.email?.value)
  const location = cleanString(CONTACT.location)

  const profileLinks = CONTACT_SOCIAL_LINKS

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <Section
      id="contact"
      eyebrow="07 / Contact"
      title="Contact"
      description="[Section subtitle placeholder inviting inquiries, collaboration, or correspondence.]"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="space-y-5 lg:col-span-5">
          <div className="surface-card space-y-4 p-6">
            {emailValue && (
              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-edge-accent bg-accent-blue-soft text-accent-blue-bright">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    {CONTACT.email?.label || 'Email'}
                  </p>
                  {emailHref ? (
                    <a
                      href={emailHref}
                      className="text-sm font-medium text-ink-primary transition-colors duration-200 hover:text-accent-blue-bright"
                    >
                      {emailValue}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-ink-primary">
                      {emailValue}
                    </p>
                  )}
                </div>
              </div>
            )}

            {location && (
              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-edge-violet bg-accent-violet-soft text-accent-violet-bright">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-ink-muted">Location</p>
                  <p className="text-sm font-medium text-ink-primary">
                    {location}
                  </p>
                </div>
              </div>
            )}
          </div>

          {profileLinks.length > 0 && (
            <div className="surface-card space-y-3 p-6">
              <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
                [Links Placeholder]
              </p>
              <div className="flex flex-wrap gap-2">
                {profileLinks.map((item, index) => {
                  const url = cleanString(item.url)
                  const key = item.id || item.label || index

                  if (url) {
                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-canvas-subtle px-3 py-2 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-edge-strong hover:text-ink-primary"
                      >
                        <span>{item.label}</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )
                  }

                  return (
                    <span
                      key={key}
                      className="inline-flex items-center gap-1.5 rounded-md border border-edge-subtle bg-canvas-subtle px-3 py-2 text-xs font-medium text-ink-muted"
                    >
                      <span>{item.placeholder || item.label}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 opacity-60"
                        aria-hidden="true"
                      />
                    </span>
                  )
                })}
              </div>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="surface-card space-y-4 p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="[Your Name]"
                  className="w-full rounded-md border border-edge-default bg-canvas-subtle px-3.5 py-2.5 text-sm text-ink-primary transition-colors duration-200 placeholder:text-ink-muted focus:border-accent-blue-bright focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="[email@example.com]"
                  className="w-full rounded-md border border-edge-default bg-canvas-subtle px-3.5 py-2.5 text-sm text-ink-primary transition-colors duration-200 placeholder:text-ink-muted focus:border-accent-blue-bright focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-ink-secondary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="[Message placeholder...]"
                className="w-full resize-y rounded-md border border-edge-default bg-canvas-subtle px-3.5 py-2.5 text-sm text-ink-primary transition-colors duration-200 placeholder:text-ink-muted focus:border-accent-blue-bright focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <p className="text-xs text-ink-muted">
                [Form submission handler placeholder]
              </p>
              <m.button
                type="submit"
                {...buttonMotion}
                className="group inline-flex items-center gap-2 rounded-md bg-accent-blue px-4 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:bg-accent-blue-bright hover:text-ink-inverse"
              >
                <span>Send Message</span>
                <Send
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </m.button>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
