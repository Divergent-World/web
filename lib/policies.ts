/**
 * Privacy, terms and support. The iPhone app links to these exact paths, and
 * App Store Connect needs the privacy and support URLs, so keep them stable.
 */
export const POLICY_LINKS = [
  { label: 'Support', href: '/support' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
] as const

/** Shown on each page and used by the sitemap. Change it whenever a policy changes. */
export const POLICIES_UPDATED = '2026-12-18'

export function formatPolicyDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00.000Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
