import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ABOUT_DESCRIPTION,
  ABOUT_FAQ,
  ABOUT_PATH,
  ABOUT_TITLE,
  HACK_NIGHT_DESCRIPTION,
  HACK_NIGHT_PATH,
  HACK_NIGHT_TITLE,
  aboutFaqJsonLd,
  aboutPageJsonLd,
  hackNightEventSeriesJsonLd,
  hackNightPageJsonLd,
} from '../src/lib/pages.ts';
import { canonicalUrl } from '../src/lib/seo.ts';

const site = new URL('https://www.purduehackers.com');

test('about and hack night titles match the requested page titles', () => {
  assert.equal(
    ABOUT_TITLE,
    'About Purdue Hackers | Student Hacker Community at Purdue'
  );
  assert.equal(
    HACK_NIGHT_TITLE,
    'Hack Night at Purdue | Weekly Friday Builder Night by Purdue Hackers'
  );
  assert.equal(ABOUT_DESCRIPTION.length > 50, true);
  assert.equal(HACK_NIGHT_DESCRIPTION.length > 50, true);
});

test('about and hack night canonical URLs are stable', () => {
  assert.equal(
    canonicalUrl(ABOUT_PATH, site),
    'https://www.purduehackers.com/about'
  );
  assert.equal(
    canonicalUrl(HACK_NIGHT_PATH, site),
    'https://www.purduehackers.com/hack-night'
  );
});

test('about FAQ JSON-LD uses the same visible questions and answers', () => {
  const faq = aboutFaqJsonLd();
  assert.equal(faq['@type'], 'FAQPage');
  assert.equal(faq.mainEntity.length, ABOUT_FAQ.length);
  for (const [index, item] of ABOUT_FAQ.entries()) {
    assert.equal(faq.mainEntity[index]?.name, item.question);
    assert.equal(faq.mainEntity[index]?.acceptedAnswer.text, item.answer);
  }
  assert.equal(
    ABOUT_FAQ.some((item) => item.question === 'What is Purdue Hackers?'),
    true
  );
  assert.equal(
    ABOUT_FAQ.some((item) => item.question === 'How do I join Purdue Hackers?'),
    true
  );
});

test('about and hack night JSON-LD use the expected schema types', () => {
  const about = aboutPageJsonLd(site);
  const page = hackNightPageJsonLd(site);
  const series = hackNightEventSeriesJsonLd(site);
  assert.equal(about['@type'], 'AboutPage');
  assert.equal(about.url, 'https://www.purduehackers.com/about');
  assert.equal(page['@type'], 'WebPage');
  assert.equal(page.url, 'https://www.purduehackers.com/hack-night');
  assert.equal(series['@type'], 'EventSeries');
  assert.equal(series.location.name, 'HIVE (BHEE 270/280)');
  assert.equal(series.location.address.streetAddress, '465 Northwestern Ave');
  assert.match(series.description, /120\+/);
  assert.match(series.description, /BHEE 270\/280/);
});
