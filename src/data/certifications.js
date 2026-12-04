/**
 * Centralized certifications and credentials catalog.
 *
 * Each entry supports:
 * - id: string (unique identifier)
 * - name: string (certification name)
 * - issuer: string (issuing organization)
 * - issueDate: string
 * - expiryDate?: string | null (optional)
 * - credentialId?: string | null (optional)
 * - credentialUrl?: string | null (optional; null when unpublished)
 */
export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    name: '[Certification Name 1]',
    issuer: '[Issuing Organization Placeholder]',
    issueDate: '[Issue Date Placeholder]',
    expiryDate: null,
    credentialId: '[Credential ID Placeholder]',
    credentialUrl: null,
  },
  {
    id: 'cert-2',
    name: '[Certification Name 2]',
    issuer: '[Issuing Organization Placeholder]',
    issueDate: '[Issue Date Placeholder]',
    expiryDate: null,
    credentialId: '[Credential ID Placeholder]',
    credentialUrl: null,
  },
  {
    id: 'cert-3',
    name: '[Certification Name 3]',
    issuer: '[Issuing Organization Placeholder]',
    issueDate: '[Issue Date Placeholder]',
    expiryDate: null,
    credentialId: '[Credential ID Placeholder]',
    credentialUrl: null,
  },
]
