const slug = '[a-z0-9]+(?:-[a-z0-9]+)*';
const topicPath = new RegExp(
  '^(?!api/|explore/)(' + slug + ')/(' + slug + ')$'
);

interface Topic {
  id: string;
  data: {
    question: string;
    title: string;
    description: string;
    next: ReadonlyArray<{ href: string }>;
  };
}

interface Destination {
  href: string;
  label?: string;
  inline?: boolean;
}

// Guides can ship in any order. Name the destination readers can visit today.
// Omit an inline link when the service can't stand in for a specific exercise.
const destinations = new Map<string, Destination>([
  [
    '/hack-night/first-visit/',
    {
      href: 'https://events.purduehackers.com/events/hack-night',
      label: 'Find the next Hack Night',
    },
  ],
  [
    '/hack-night/checkpoints/',
    {
      href: 'https://checkpoints.purduehackers.com/',
      label: 'Open the Checkpoints queue',
    },
  ],
  [
    '/hack-night/badge-design/',
    {
      href: 'https://github.com/purduehackers/badge-designs',
      label: 'Browse badge and stamp artwork',
    },
  ],
  ['/hack-night/passports/', { href: 'https://passports.purduehackers.com/' }],
  [
    '/hardware/soldering/',
    {
      href: 'https://makerspace.purduehackers.com/',
      label: 'Visit the makerspace',
    },
  ],
  [
    '/hardware/3d-printed-enclosures/',
    {
      href: 'https://print.purduehackers.com/submit',
      label: 'Sign in to submit a print',
      inline: false,
    },
  ],
  [
    '/projects/teammates/',
    {
      href: 'https://discord.gg/5paFjKzdPE',
      label: 'Meet teammates on Discord',
    },
  ],
  ['/projects/funding/', { href: 'https://grants.purduehackers.com/' }],
  ['/projects/share-your-work/', { href: 'https://ships.purduehackers.com/' }],
  [
    '/founders/feedback/',
    {
      href: '/purdue-founders/',
      label: 'Meet other founders at Purdue',
      inline: false,
    },
  ],
]);

export function resolveLink(
  url: string,
  published: ReadonlySet<string>
): Destination {
  const page = url.split('#', 1)[0];
  if (
    /^https:\/\/[^/]/.test(url) ||
    /^#[a-z][\w-]*$/.test(url) ||
    url === '/purdue-founders/' ||
    published.has(page)
  )
    return { href: url };
  const fallback = destinations.get(page);
  if (!fallback) throw new Error('Unknown topic link ' + url);
  return fallback;
}

export function topicPaths<T extends Topic>(topics: T[]) {
  const published = new Set(topics.map(({ id }) => '/' + id + '/'));
  if (published.size !== topics.length) throw new Error('Duplicate topic URL');
  for (const key of ['title', 'description', 'question'] as const) {
    const unique = new Set(
      topics.map(({ data }) => data[key].trim().toLowerCase())
    );
    if (unique.size !== topics.length)
      throw new Error('Duplicate topic ' + key);
  }

  return topics.map((page) => {
    const match = topicPath.exec(page.id);
    if (!match) throw new Error('Expected a topic/slug pair, got ' + page.id);
    const [, term, slug] = match;
    const targets = page.data.next.map(({ href }) => href);
    for (const href of targets) {
      if (
        !href.startsWith('/') ||
        !href.endsWith('/') ||
        !topicPath.test(href.slice(1, -1))
      )
        throw new Error('Invalid related path on ' + page.id);
    }
    if (
      new Set(targets).size !== targets.length ||
      targets.includes('/' + page.id + '/')
    ) {
      throw new Error('Repeated or self-referential link on ' + page.id);
    }
    return { params: { term, slug }, props: { page, published } };
  });
}
