/**
 * Centralized contact details, location, and external profile links.
 *
 * Replace placeholder values and set valid URLs / mailto links once verified
 * details are ready. Empty or null URLs will render as static placeholders
 * instead of broken links.
 */
export const CONTACT = {
  email: {
    label: 'Email',
    value: '[email@example.com]',
    href: null,
  },
  location: '[Location Placeholder]',
  github: {
    id: 'github',
    label: 'GitHub',
    url: null,
    placeholder: '[GitHub Placeholder]',
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    url: null,
    placeholder: '[LinkedIn Placeholder]',
  },
  otherLinks: [
    {
      id: 'other-1',
      label: '[Other Link]',
      url: null,
      placeholder: '[Other Link Placeholder]',
    },
  ],
}

export const CONTACT_SOCIAL_LINKS = [
  CONTACT.github,
  CONTACT.linkedin,
  ...(CONTACT.otherLinks ?? []),
].filter(Boolean)
