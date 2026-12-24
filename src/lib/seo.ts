export const SITE_URL = 'https://www.purduehackers.com';

export const DEFAULT_TITLE =
  'Purdue Hackers | Student Hacker Community at Purdue';

export const DEFAULT_DESCRIPTION =
  'Student-run hacker community at Purdue University since 2013. 3,000+ members on Discord and 120+ people building every Friday at Hack Night in the HIVE (BHEE 270/280).';

export const ORGANIZATION_SAME_AS = [
  'https://discord.gg/phack',
  'https://github.com/purduehackers',
  'https://www.instagram.com/purduehackers/',
  'https://www.linkedin.com/company/purdue-hackers/',
  'https://x.com/purduehackers/',
  'https://www.youtube.com/@PurdueHackers/',
] as const;

export function siteOrigin(site: URL | undefined): URL {
  return site ?? new URL(SITE_URL);
}

/** Canonical URL with query strings and hashes stripped. */
export function canonicalUrl(
  pathname: string,
  site: URL | undefined = undefined
): string {
  const url = new URL(pathname, siteOrigin(site));
  url.search = '';
  url.hash = '';
  return url.href;
}

export function absoluteUrl(
  pathOrUrl: string,
  site: URL | undefined = undefined
): string {
  return new URL(pathOrUrl, siteOrigin(site)).href;
}

export function organizationJsonLd(site: URL | undefined = undefined) {
  const origin = siteOrigin(site).origin;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Purdue Hackers',
    url: `${origin}/`,
    logo: `${origin}/glider.svg`,
    foundingDate: '2013',
    email: 'phackers@purdue.edu',
    description: DEFAULT_DESCRIPTION,
    sameAs: [...ORGANIZATION_SAME_AS],
    location: {
      '@type': 'Place',
      name: 'HIVE (BHEE 270/280)',
      url: 'https://engineering.purdue.edu/HIVE',
    },
  };
}
