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

// Inline links should keep working even when their companion article is
// still in review. These are existing destinations for the same tasks.
const destinations = new Map([
  [
    '/hack-night/first-visit/',
    'https://events.purduehackers.com/events/hack-night',
  ],
  ['/hack-night/checkpoints/', 'https://checkpoints.purduehackers.com/'],
  ['/hack-night/badge-design/', 'https://badges.purduehackers.com/viewer'],
  ['/hack-night/passports/', 'https://passports.purduehackers.com/'],
  ['/hardware/soldering/', 'https://makerspace.purduehackers.com/'],
  [
    '/hardware/3d-printed-enclosures/',
    'https://print.purduehackers.com/submit',
  ],
  ['/projects/teammates/', 'https://discord.gg/5paFjKzdPE'],
  ['/projects/funding/', 'https://grants.purduehackers.com/'],
  ['/projects/share-your-work/', 'https://ships.purduehackers.com/'],
  ['/founders/feedback/', '/purdue-founders/'],
]);

export function resolveLink(url: string, published: ReadonlySet<string>) {
  if (
    /^https:\/\/[^/]/.test(url) ||
    /^#[a-z][\w-]*$/.test(url) ||
    url === '/purdue-founders/' ||
    published.has(url)
  )
    return url;
  const fallback = destinations.get(url);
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
