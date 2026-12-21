/**
 * Centralized contact details, location, external profile links, and
 * configurable contact form integration.
 *
 * Replace placeholder/null values once verified details are ready.
 * Empty or null URLs render as static labels instead of broken links.
 */
export const CONTACT = {
  email: {
    label: 'Email',
    value: '',
    href: null,
    placeholder: 'Email address coming soon',
  },
  location: 'Maharashtra, India',
  github: {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/ashwinbolne-cs',
    placeholder: 'GitHub',
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    url: null,
    placeholder: 'LinkedIn (coming soon)',
  },
  x: {
    id: 'x',
    label: 'X',
    url: null,
    placeholder: 'X (coming soon)',
  },
}

/**
 * Contact form submission configuration.
 * Set `endpoint` to a real backend or email service URL when ready.
 * While null, valid submissions are never faked as sent.
 */
export const CONTACT_FORM = {
  endpoint: null,
  method: 'POST',
}

export const CONTACT_SOCIAL_LINKS = [
  CONTACT.github,
  CONTACT.linkedin,
  CONTACT.x,
].filter(Boolean)
