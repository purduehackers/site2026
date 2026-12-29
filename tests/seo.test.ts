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

test('the founders invitation shows the next public meetup and a first visit to Hack Night', async () => {
  const page = await readFile(
    new URL('../src/pages/purdue-founders.astro', import.meta.url),
    'utf8'
  );
  assert.match(page, /getNextHackNight\(\)/);
  assert.ok(
    page.includes('https://events.purduehackers.com/events/hack-night')
  );
  assert.doesNotMatch(page, /<(?:canvas|script|input|form)\b/);
  assert.doesNotMatch(page, /\.\.\/assets\/hack-night\//);
  const images = Array.from(page.matchAll(/\.\.\/assets\/[\w-]+\.webp/g));
  assert.deepEqual(images.map(([filename]) => filename).sort(), [
    '../assets/founders-build.webp',
    '../assets/purdue-founders-card.webp',
  ]);
  assert.equal((page.match(/<img\b/g) ?? []).length, 1);
  assert.equal((page.match(/fetchpriority="high"/g) ?? []).length, 1);
  assert.match(page, /src=\{controller\.src\}/);
  assert.match(page, /alt=\{alt\}/);
  assert.ok(
    page.includes('href="#hack-night"') && page.includes('id="hack-night"')
  );
  assert.match(page, /href=\{next\?\.href/);
  assert.match(page, /<time datetime=/);
  assert.match(page, /next\.room/);
  assert.doesNotMatch(page, /blog\.purduehackers\.com/);
  for (const [photo] of images) {
    const path = new URL('../src/pages/' + photo, import.meta.url);
    const image = await readFile(path);
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  }
});

test('students can find a collaborator and join Checkpoints without waiting for client-side content', async () => {
  const page = await readFile(
    new URL('../src/pages/purdue-founders.astro', import.meta.url),
    'utf8'
  );
  const invitation = page
    .split('<main')[1]
    .split('</main>')[0]
    .replace(/\s+/g, ' ');
  for (const link of [
    'https://discord.gg/',
    'https://ships.purduehackers.com/',
    'https://checkpoints.purduehackers.com/',
  ]) {
    assert.ok(invitation.includes('href="' + link));
  }
  assert.equal((invitation.match(/class="next"/g) ?? []).length, 1);
  for (const text of [
    'Purdue founders',
    'Purdue Hackers’ Hack Night',
    'Come with an idea',
    'cofounder',
    'Friday',
    'Brown Family Hall',
    '#introductions',
    'Checkpoints',
  ]) {
    assert.ok(invitation.includes(text), text);
  }
});
