/**
 * Centralized certifications and security training catalog.
 *
 * Each entry supports:
 * - id: string (unique identifier)
 * - kind: 'certification' | 'training'
 * - icon: 'award' | 'shield' | 'terminal'
 * - name: string (credential or training platform name)
 * - provider?: string | null (issuing or authoring organization)
 * - platform?: string | null (delivery platform, when distinct from provider)
 * - type: string (credential or training category)
 * - status: 'Completed' | 'Learning' | string
 * - issueDate?: string | null (optional)
 * - expiryDate?: string | null (optional)
 * - credentialId?: string | null (optional)
 * - credentialUrl?: string | null (optional; null when unpublished)
 */
export const CERTIFICATIONS = [
  {
    id: 'google-cybersecurity',
    kind: 'certification',
    icon: 'award',
    name: 'Google Cybersecurity Professional Certificate',
    provider: 'Google',
    platform: 'Coursera',
    type: 'Professional Certificate',
    status: 'Completed',
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: 'portswigger-wsa',
    kind: 'training',
    icon: 'shield',
    name: 'PortSwigger Web Security Academy',
    provider: 'PortSwigger',
    platform: 'Web Security Academy',
    type: 'Practical Security Training',
    status: 'Learning',
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: 'tryhackme',
    kind: 'training',
    icon: 'terminal',
    name: 'TryHackMe',
    provider: 'TryHackMe',
    platform: null,
    type: 'Hands-on Cybersecurity Training',
    status: 'Learning',
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
]
