import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { YAML } from 'bun';
import { guideBreadcrumbs, guideHref, topics } from '../src/lib/guides.ts';
import { SITE_URL } from '../src/lib/seo.ts';

const dir = new URL('../src/guides/', import.meta.url);
const guides = readdirSync(dir)
  .filter((name) => name.endsWith('.md'))
  .map((file) => {
    const id = file.slice(0, -3);
    const source = readFileSync(new URL(file, dir), 'utf8');
    const [, frontmatter, article] = source.split(/^---\r?$/m);
    return { id, article, ...YAML.parse(frontmatter) };
  });

test('each guide has a distinct destination, heading and search snippet', () => {
  for (const field of ['title', 'heading', 'description']) {
    assert.equal(
      new Set(guides.map((g) => g[field])).size,
      guides.length,
      field
    );
  }
  assert.deepEqual(new Set(guides.map((g) => g.topic)), new Set(topics));
  for (const { id, article } of guides) {
    assert.ok(!/^# /m.test(article), 'the layout owns the h1 on ' + id);
    assert.match(article, /^## /m);
  }
});

test('related guides and in-text guide links resolve to a different known guide', () => {
  const paths = new Set(guides.map(({ id }) => guideHref(id)));
  for (const { id, related, choices, action, article } of guides) {
    const links = [
      ...related.map(guideHref),
      ...choices.map(({ href }) => href),
      action.href,
      ...Array.from(article.matchAll(/\]\((\/[^)]+)\)/g), (m) => m[1]),
    ];
    for (const href of links) {
      if (!href.startsWith('/guides/') && !href.startsWith('/purdue-founders'))
        continue;
      assert.ok(paths.has(href), id + ' points to ' + href);
      assert.notEqual(href, guideHref(id));
    }
  }
});

test('the founders guide lives at a single top-level path with full breadcrumbs', () => {
  const founders = guides.find(({ id }) => id === 'purdue-founders');
  const path = guideHref(founders.id);
  assert.equal(path, '/purdue-founders/');
  const crumbs = guideBreadcrumbs(SITE_URL, founders.heading, path);
  assert.deepEqual(
    crumbs.itemListElement.map((step) => step.item),
    [SITE_URL + '/', SITE_URL + '/guides/', SITE_URL + path]
  );
  assert.equal(guideHref('example'), '/guides/example/');
});

test('discovery files have one sitemap and apply the API exclusion to each crawler', () => {
  const text = readFileSync(
    new URL('../public/robots.txt', import.meta.url),
    'utf8'
  );
  assert.deepEqual(text.match(/^Sitemap: .+$/gm), [
    'Sitemap: ' + SITE_URL + '/sitemap-index.xml',
  ]);
  for (const group of text
    .split(/\n\n/)
    .filter((group) => group.startsWith('User-agent:'))) {
    assert.match(group, /^Disallow: \/api\/$/m);
  }
});
