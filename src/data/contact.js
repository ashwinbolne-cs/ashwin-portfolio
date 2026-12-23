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
    value: 'ashwinbolne@gmail.com',
    href: 'mailto:ashwinbolne@gmail.com',
    placeholder: 'Not listed publicly',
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
    url: 'https://x.com/ashwinsec',
    placeholder: 'X (coming soon)',
  },
}

/**
 * Contact form submission configuration (FormSubmit.co AJAX endpoint).
 * Note: The recipient must confirm the first submission via the FormSubmit
 * activation email sent to ashwinbolne@gmail.com before messages deliver.
 */
export const CONTACT_FORM = {
  endpoint: 'https://formsubmit.co/ajax/ashwinbolne@gmail.com',
  method: 'POST',
  subject: 'New Portfolio Contact Message',
}

export const CONTACT_SOCIAL_LINKS = [
  CONTACT.github,
  CONTACT.linkedin,
  CONTACT.x,
].filter((item) => typeof item?.url === 'string' && item.url.trim().length > 0)
