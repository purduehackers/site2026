import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { renderTopic, typeSize } from '../src/lib/topicContent';
import { resolveLink, topicPaths } from '../src/lib/topicPaths';
import { canonicalUrl } from '../src/lib/seo';

// Tests run in Bun. Keep its YAML reader out of the production dependency tree.
declare const Bun: { YAML: { parse(source: string): unknown } };

const root = fileURLToPath(new URL('../', import.meta.url));
const directory = resolve(root, 'src/data/topics');

const topic = (id: string, ...targets: string[]) => ({
  id,
  data: {
    question: id + '?',
    title: id,
    description: 'Details of ' + id,
    next: targets.map((href) => ({ href })),
  },
});
const first = 'hack-night/first-visit';

test('only explicit, two-part topic URLs are eligible for static generation', () => {
  const [visit, hive] = topicPaths([
    topic(first, '/vs/hive/'),
    topic('vs/hive', '/' + first + '/'),
  ]);
  assert.deepEqual(visit.params, { term: 'hack-night', slug: 'first-visit' });
  assert.deepEqual(hive.params, { term: 'vs', slug: 'hive' });
  assert.equal(
    canonicalUrl('/vs/hive?ref=discord'),
    'https://www.purduehackers.com/vs/hive/'
  );
  for (const id of [
    'api/private',
    'vs/Other',
    'vs/',
    'projects/../../index',
    'vs/a/b',
    'vs/-foo',
    'projects/too--many',
  ]) {
    assert.throws(() => topicPaths([topic(first), topic(id)]), /topic\/slug/);
  }
});

test('broken navigation and duplicate pages fail the build', () => {
  assert.throws(
    () => topicPaths([topic(first), topic(first)]),
    /Duplicate topic URL/
  );
  assert.throws(
    () => topicPaths([topic(first, '/vs/no-trailing-slash')]),
    /Invalid related path/
  );
  assert.throws(
    () => topicPaths([topic(first, '/vs/a/', '/vs/a/')]),
    /Repeated/
  );
  assert.throws(
    () => topicPaths([topic(first, '/' + first + '/')]),
    /self-referential/
  );
  const copy = { ...topic(first), id: 'vs/copy' };
  assert.throws(
    () => topicPaths([topic(first), copy]),
    /Duplicate topic title/
  );
  copy.data.title = 'Unique';
  assert.throws(
    () => topicPaths([topic(first), copy]),
    /Duplicate topic description/
  );
});

test('a single guide is useful on its own and cross-links appear as other guides arrive', () => {
  assert.deepEqual(topicPaths([]), []);
  const source = topic('teams/first-meeting', '/' + first + '/');
  const path = '/' + first + '/';
  const [alone] = topicPaths([source]);
  const [both] = topicPaths([source, topic(first)]);
  const example = '### When?\n\nCome to [Hack Night](' + path + ').';
  const destination = 'https://events.purduehackers.com/events/hack-night';
  assert.equal(resolveLink(path, alone.props.published), destination);
  assert.ok(
    renderTopic(example, alone.props.published).includes(
      'href="' + destination + '"'
    )
  );
  assert.ok(
    renderTopic(example, both.props.published).includes('href="' + path + '"')
  );
  assert.throws(
    () => resolveLink('/vs/bad/', alone.props.published),
    /Unknown/
  );
  assert.throws(() => resolveLink('//wrong', alone.props.published), /Unknown/);
  assert.doesNotMatch(
    renderTopic('<script>alert(1)</script>', alone.props.published),
    /<script>/
  );
});

test('the display face fits wide and narrow labels in their column', () => {
  assert.equal(typeSize(['WIDE', 'WWWWW'], 38, 10), '8.00vw');
  assert.equal(typeSize(['I'], 38, 10), '10.00vw');
});

test('all topic sources have working links, local artwork and distinct share images', async () => {
  const files = (await readdir(directory, { recursive: true })).filter((f) =>
    f.endsWith('.md')
  );
  const sources = await Promise.all(
    files.map(async (file) => {
      const path = resolve(directory, file);
      const source = await readFile(path, 'utf8');
      const [, header, body] = source.split(/^---\s*$/m);
      const data = Bun.YAML.parse(header) as {
        question: string;
        title: string;
        description: string;
        photo: string;
        heading: string[];
        next: { href: string }[];
        action: { href: string };
        inset: string | { label: string; text: string };
      };
      assert.equal(data.heading.length, 2);
      assert.match(body, /^### /m);
      assert.ok(data.photo.endsWith('/art/' + file.replace(/\.md$/, '.webp')));
      const img = await readFile(resolve(dirname(path), data.photo));
      assert.equal(img.toString('ascii', 8, 12), 'WEBP', file);
      const digest = (bytes: Uint8Array) =>
        createHash('sha256').update(bytes).digest('hex');
      const preview = await readFile(
        resolve(root, 'src/assets/topics/cards', file.replace(/\.md$/, '.webp'))
      );
      assert.equal(preview.toString('ascii', 8, 12), 'WEBP', file);
      const links = [...body.matchAll(/\]\(([^)]+)\)/g)].map(
        (match) => match[1]
      );
      return {
        id: file.slice(0, -3),
        data,
        links: [...links, data.action.href],
        art: digest(img),
        preview: digest(preview),
      };
    })
  );
  const routes = topicPaths(sources);
  const urls = new Set(routes.map(({ props }) => '/' + props.page.id + '/'));
  assert.equal(new Set(sources.map((s) => s.preview)).size, routes.length);
  assert.equal(new Set(sources.map((s) => s.art)).size, routes.length);
  for (const page of sources) {
    for (const url of page.links) {
      if (url.startsWith('https://') || url === '/purdue-founders/') continue;
      if (url.startsWith('#')) assert.equal(url, '#' + page.data.inset);
      else assert.ok(resolveLink(url, urls));
    }
  }
  const home = await readFile(resolve(root, 'src/pages/index.astro'), 'utf8');
  assert.ok(home.includes('href="/explore/"'));
});
