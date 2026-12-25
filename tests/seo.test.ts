import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  GOOGLE_MAPS_URL,
  ORGANIZATION_SAME_AS,
  absoluteUrl,
  canonicalUrl,
  organizationJsonLd,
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
  assert.equal(
    canonicalUrl('/about/', new URL('https://www.purduehackers.com')),
    'https://www.purduehackers.com/about'
  );
  assert.equal(
    canonicalUrl('/hack-night/', new URL('https://www.purduehackers.com')),
    'https://www.purduehackers.com/hack-night'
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
