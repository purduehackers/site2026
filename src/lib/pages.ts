import { GOOGLE_MAPS_URL, SITE_URL, canonicalUrl, siteOrigin } from './seo';

export const ABOUT_PATH = '/about';
export const HACK_NIGHT_PATH = '/hack-night';

export const ABOUT_TITLE =
  'About Purdue Hackers | Student Hacker Community at Purdue';

export const ABOUT_DESCRIPTION =
  'Purdue Hackers is a student-run hacker community and 501(c)(3) nonprofit at Purdue University, founded in 2013. 3,000+ members on Discord and 120+ builders every Friday at Hack Night in the HIVE (BHEE 270/280).';

export const HACK_NIGHT_TITLE =
  'Hack Night at Purdue | Weekly Friday Builder Night by Purdue Hackers';

export const HACK_NIGHT_DESCRIPTION =
  "Hack Night is Purdue Hackers' weekly Friday gathering in the HIVE (BHEE 270/280) where 120+ Purdue students build software, hardware, art, and other projects together.";

export const DISCORD_INVITE = 'https://discord.gg/phack';
export const EVENTS_URL = 'https://events.purduehackers.com/';
export const MAKERSPACE_URL = 'https://makerspace.purduehackers.com/';
export const GRANTS_URL = 'https://grants.purduehackers.com/';
export const BLOG_URL = 'https://blog.purduehackers.com/';
export const BENTO_URL = 'https://bento.purduehackers.com/';
export const SPILL_URL = 'https://spill.purduehackers.com/';
export const BURST_URL = 'https://burst.purduehackers.com/';
export const HIVE_URL = 'https://engineering.purdue.edu/HIVE';
export const CONTACT_EMAIL = 'phackers@purdue.edu';

export const HIVE_ADDRESS = {
  streetAddress: '465 Northwestern Ave',
  addressLocality: 'West Lafayette',
  addressRegion: 'IN',
  addressCountry: 'US',
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

/** Visible FAQ copy. JSON-LD must use these same questions and answers. */
export const ABOUT_FAQ: FaqItem[] = [
  {
    question: 'What is Purdue Hackers?',
    answer:
      'Purdue Hackers is a student-run hacker community and 501(c)(3) nonprofit at Purdue University, founded in 2013. It has 3,000+ members on Discord at https://discord.gg/phack and 120+ builders every Friday night at Hack Night in the HIVE at BHEE 270/280.',
  },
  {
    question: 'Do I need to be a CS major or experienced programmer to join?',
    answer:
      'No. Any Purdue student can join, including people who have never written code and students from any major.',
  },
  {
    question: 'How do I join Purdue Hackers?',
    answer:
      'Join Discord at https://discord.gg/phack and show up to Hack Night. There is no application or dues.',
  },
  {
    question: 'Where is the HIVE and Hack Night located?',
    answer:
      'BHEE 270/280, Electrical Engineering Building, 465 Northwestern Ave, West Lafayette, IN.',
  },
  {
    question: 'How is Purdue Hackers different from BoilerMake?',
    answer:
      'Purdue Hackers meets weekly on Friday nights for open-ended building and demos. It is free and open to all Purdue students, with no application. The focus is a long-term community, hardware, software, and art projects, plus the makerspace and microgrants. BoilerMake is an annual 36-hour weekend hackathon: a judged competition that uses an application.',
  },
  {
    question: 'What are Purdue Hackers microgrants (µgrants)?',
    answer:
      'Microgrants (µgrants) are small grants from Purdue Hackers for student software, hardware, and art projects. Details and applications are at https://grants.purduehackers.com/.',
  },
  {
    question: 'What is the contact and 501(c)(3) status of Purdue Hackers?',
    answer:
      'Purdue Hackers is a 501(c)(3) nonprofit. Contact phackers@purdue.edu.',
  },
];

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function hivePlace() {
  return {
    '@type': 'Place',
    name: 'HIVE (BHEE 270/280)',
    url: HIVE_URL,
    hasMap: GOOGLE_MAPS_URL,
    address: {
      '@type': 'PostalAddress',
      ...HIVE_ADDRESS,
    },
  };
}

export function aboutPageJsonLd(site: URL | undefined = undefined) {
  const origin = siteOrigin(site).origin;
  const url = canonicalUrl(ABOUT_PATH, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Purdue Hackers',
      url: `${origin}/`,
    },
    about: {
      '@type': 'Organization',
      name: 'Purdue Hackers',
      url: `${origin}/`,
    },
    mainEntity: {
      '@type': 'Organization',
      name: 'Purdue Hackers',
      url: `${origin}/`,
    },
  };
}

export function aboutFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ABOUT_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function hackNightPageJsonLd(site: URL | undefined = undefined) {
  const origin = siteOrigin(site).origin;
  const url = canonicalUrl(HACK_NIGHT_PATH, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: HACK_NIGHT_TITLE,
    description: HACK_NIGHT_DESCRIPTION,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Purdue Hackers',
      url: `${origin}/`,
    },
    about: {
      '@type': 'EventSeries',
      name: 'Hack Night',
      url,
    },
  };
}

export function hackNightEventSeriesJsonLd(site: URL | undefined = undefined) {
  const origin = siteOrigin(site).origin;
  const url = canonicalUrl(HACK_NIGHT_PATH, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'EventSeries',
    name: 'Hack Night',
    description: HACK_NIGHT_DESCRIPTION,
    url,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    isAccessibleForFree: true,
    location: hivePlace(),
    organizer: {
      '@type': 'Organization',
      name: 'Purdue Hackers',
      url: `${origin}/`,
    },
    eventSchedule: {
      '@type': 'Schedule',
      byDay: 'https://schema.org/Friday',
      startTime: '20:00',
      scheduleTimezone: 'America/Indiana/Indianapolis',
    },
  };
}

export function pageCanonical(
  path: string,
  site: URL | undefined = undefined
): string {
  return canonicalUrl(path, site ?? new URL(SITE_URL));
}
