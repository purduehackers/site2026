import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  GOOGLE_MAPS_URL,
  ORGANIZATION_SAME_AS,
  absoluteUrl,
  canonicalUrl,
  organizationJsonLd,
  websiteJsonLd,
} from '../src/lib/seo.ts';

test('canonical URLs drop query strings such as x_astro_path', () => {
  assert.equal(
    canonicalUrl(
      '/?x_astro_path=%2F',
      new URL('https://www.purduehackers.com')
    ),
    'https://www.purduehackers.com/'
  );
  assert.equal(
    canonicalUrl('/', new URL('https://www.purduehackers.com')),
    'https://www.purduehackers.com/'
  );
});

test('relative asset paths become absolute https URLs', () => {
  assert.equal(
    absoluteUrl(
      '/_astro/thumbnail.nYcm9XDV.png',
      new URL('https://www.purduehackers.com')
    ),
    'https://www.purduehackers.com/_astro/thumbnail.nYcm9XDV.png'
  );
});

test('organization JSON-LD uses verified sameAs URLs and brand facts', () => {
  const jsonLd = organizationJsonLd(new URL('https://www.purduehackers.com'));
  assert.equal(jsonLd['@type'], 'Organization');
  assert.equal(jsonLd.name, 'Purdue Hackers');
  assert.equal(jsonLd.foundingDate, '2013');
  assert.equal(jsonLd.description, DEFAULT_DESCRIPTION);
  assert.match(jsonLd.description, /3,000\+/);
  assert.match(jsonLd.description, /120\+/);
  assert.match(jsonLd.description, /BHEE 270\/280/);
  assert.deepEqual(jsonLd.sameAs, [...ORGANIZATION_SAME_AS]);
  assert.equal(jsonLd.sameAs.includes('https://discord.gg/phack'), true);
  assert.equal(jsonLd.sameAs.includes(GOOGLE_MAPS_URL), true);
  assert.equal(jsonLd.location['@type'], 'Place');
  assert.equal(jsonLd.location.hasMap, GOOGLE_MAPS_URL);
  assert.equal(
    DEFAULT_TITLE,
    'Purdue Hackers | Student Hacker Community at Purdue'
  );
  assert.equal(DEFAULT_DESCRIPTION.length > 50, true);
});

test('the site and organization share a publisher identity on the canonical host', () => {
  const org = organizationJsonLd();
  const website = websiteJsonLd();
  assert.equal(website.publisher['@id'], org['@id']);
  assert.equal(org['@id'], 'https://www.purduehackers.com/#organization');
  assert.equal(website.url, 'https://www.purduehackers.com/');
  assert.equal(org.location.address.postalCode, '47907');
});

test('inner pages consolidate slash and query variants without changing asset paths', () => {
  assert.equal(
    canonicalUrl('/purdue-founders?ref=calendar'),
    canonicalUrl('/purdue-founders/')
  );
  assert.equal(
    canonicalUrl('/glider.svg'),
    'https://www.purduehackers.com/glider.svg'
  );
});

test('the founders invitation leads to the next public night and uses Hack Night photos', async () => {
  const page = await readFile(
    new URL('../src/pages/purdue-founders.astro', import.meta.url),
    'utf8'
  );
  assert.match(page, /getNextHackNight\(\)/);
  assert.ok(
    page.includes('https://events.purduehackers.com/events/hack-night')
  );
  assert.doesNotMatch(page, /<(?:canvas|script|input|form)\b/);
  const photos = Array.from(
    page.matchAll(/\.\.\/assets\/hack-night\/[0-9]+\.webp/g)
  );
  assert.ok(photos.length > 0);
  for (const [photo] of photos) {
    const path = new URL('../src/pages/' + photo, import.meta.url);
    const image = await readFile(path);
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  }
});
