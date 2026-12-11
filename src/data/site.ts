/**
 * Facts about Monasterie used in search-engine structured data (schema.org).
 * Only things stated on the site itself go here.
 */
import { CONTACT_EMAIL, SOCIALS } from './links';

const SITE = 'https://www.monasteriewatches.com/';
const profiles = SOCIALS.map((s) => s.href).filter(Boolean);

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE}#organization`,
  name: 'Monasterie Watch Company',
  // Other names people search for, so they all point to this brand.
  alternateName: ['Monasterie', 'Monasterie Watch Co.', 'Monasterie Watches'],
  url: SITE,
  logo: `${SITE}brand/icon-512.png`,
  slogan: 'Conversatio Morum',
  description:
    'Monasterie Watch Company designs watches, from the timeless to the futuristic, in the spirit of the monks who improved the human experience.',
  founder: {
    '@type': 'Person',
    name: 'Matthew Sheets',
    jobTitle: 'Founder and designer',
  },
  // Links the brand's social profiles to this site, so search engines and
  // AI tools treat them as one brand. Filled from src/data/links.ts.
  ...(profiles.length ? { sameAs: profiles } : {}),
  // No street address on purpose: the brand has no public premises yet.
  ...(CONTACT_EMAIL
    ? {
        email: CONTACT_EMAIL,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: CONTACT_EMAIL,
          availableLanguage: 'English',
        },
      }
    : {}),
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE}#website`,
  name: 'Monasterie Watch Company',
  // Google can show one of these as the site name in results.
  alternateName: ['Monasterie', 'Monasterie Watch Co.', 'Monasteriewatches'],
  url: SITE,
  publisher: { '@id': `${SITE}#organization` },
};

export const SITE_URL = SITE;
