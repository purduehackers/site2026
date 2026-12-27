export const SITE_URL = 'https://www.purduehackers.com';

export const DEFAULT_TITLE =
  'Purdue Hackers | Student Hacker Community at Purdue';

export const DEFAULT_DESCRIPTION =
  'Student-run hacker community at Purdue University since 2013. 3,000+ members on Discord and 120+ people building every Friday at Hack Night in the HIVE (BHEE 270/280).';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Purdue+Hackers/@40.4283562,-86.9115632,17z/data=!3m1!4b1!4m6!3m5!1s0x8812e30025166b39:0xc3e15b896f5b9505!8m2!3d40.4283562!4d-86.9115632!16s%2Fg%2F11z_ftcpqh';

export const ORGANIZATION_SAME_AS = [
  'https://discord.gg/phack',
  'https://github.com/purduehackers',
  'https://www.instagram.com/purduehackers/',
  'https://www.linkedin.com/company/purdue-hackers/',
  'https://x.com/purduehackers/',
  'https://www.youtube.com/@PurdueHackers/',
  GOOGLE_MAPS_URL,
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
  // Public pages share one trailing-slash convention across links, cards and sitemaps.
  if (!url.pathname.endsWith('/') && !/\.[^/]+$/.test(url.pathname))
    url.pathname += '/';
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
    '@id': `${origin}/#organization`,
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
      hasMap: GOOGLE_MAPS_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '465 Northwestern Ave',
        addressLocality: 'West Lafayette',
        addressRegion: 'IN',
        postalCode: '47907',
        addressCountry: 'US',
      },
    },
  };
}

export function websiteJsonLd(site?: URL) {
  const url = canonicalUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}#website`,
    url,
    name: 'Purdue Hackers',
    publisher: { '@id': `${url}#organization` },
  };
}
