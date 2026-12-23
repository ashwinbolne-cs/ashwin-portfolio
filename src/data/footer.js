import { CONTACT_SOCIAL_LINKS } from './contact'
import { PROFILE } from './profile'
import { NAV_ITEMS } from './sections'

/**
 * Centralized footer configuration reusing profile, navigation, and contact
 * data sources without duplicating personal details or links.
 */
export const FOOTER = {
  brand: PROFILE.name,
  copyright: `© ${new Date().getFullYear()} ${PROFILE.name}. All rights reserved.`,
  navigationLinks: NAV_ITEMS.map((item) => ({
    id: item.id,
    label: item.label,
    href: item.href ?? `#${item.id}`,
  })),
  socialLinks: CONTACT_SOCIAL_LINKS,
  backToTopLabel: 'Back to Top',
}
