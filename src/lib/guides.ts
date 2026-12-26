export const topics = [
  'Meet people',
  'Choose a program',
  'Build a project',
  'Share your work',
] as const;

export function guideHref(id: string) {
  return id === 'purdue-founders' ? '/purdue-founders/' : `/guides/${id}/`;
}

export function guideBreadcrumbs(
  origin: string,
  heading?: string,
  path?: string
) {
  const pages = [
    { name: 'Purdue Hackers', path: '/' },
    { name: 'Guides', path: '/guides/' },
  ];
  if (heading && path) pages.push({ name: heading, path });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: pages.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, origin).href,
    })),
  };
}
