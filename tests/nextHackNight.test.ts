import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getNextHackNight, nextHackNight } from '../src/lib/nextHackNight.ts';

const now = Date.parse('2026-12-27T02:00:00Z');
const night = {
  start: '2027-01-16T01:00:00Z',
  slug: '7.13',
  eventType: 'hack-night',
  location_name: 'HIVE (BHEE 270/280)',
  published: true,
};

test('sorts published listings in Purdue local time and uses the actual room', () => {
  const result = nextHackNight(
    [
      { ...night, start: '2027-03-23T00:00:00Z' },
      { ...night, start: '2026-11-08T01:00:00Z' },
      { ...night, location_name: 'Lawson Commons' },
    ],
    now
  );
  assert.equal(
    result?.href,
    'https://events.purduehackers.com/events/hack-night/7.13'
  );
  assert.equal(result?.time, 'Fri, Jan 15 at 8 PM');
  assert.equal(result?.room, 'Lawson Commons');
  assert.equal(
    nextHackNight([{ ...night, start: '2027-07-10T00:00:00Z' }], now)?.time,
    'Fri, Jul 9 at 8 PM'
  );
});

test('does not invent a date from expired, incorrect or incomplete data', () => {
  assert.equal(
    nextHackNight(
      [
        null,
        {},
        { ...night, eventType: 'workshop' },
        { ...night, published: false },
        { ...night, published: undefined },
        { ...night, start: 'not a date' },
        { ...night, slug: '../x' },
      ],
      now
    ),
    null
  );
  assert.equal(nextHackNight([night], Date.parse(night.start)), null);
  assert.equal(nextHackNight(undefined, now), null);
});

test('outages and malformed responses leave the regular calendar link available', async () => {
  for (const response of [
    new Response('bad json'),
    new Response('', { status: 503 }),
  ]) {
    assert.equal(
      await getNextHackNight((async () => response) as typeof fetch),
      null
    );
  }
  assert.equal(
    await getNextHackNight((async () => {
      throw new Error('offline');
    }) as typeof fetch),
    null
  );
});

test('shows building and room numbers from the next event', () => {
  assert.equal(nextHackNight([night], now)?.room, 'BHEE 270/280');
  for (const [input, room] of [
    ['The HIVE (BHEE 270 and 280)', 'BHEE 270 and 280'],
    ['Brown Family Hall, BHEE 280N', 'BHEE 280N'],
    ['The HIVE', ''],
    ['LWSN B151', 'LWSN B151'],
    ['   ', ''],
  ]) {
    assert.equal(
      nextHackNight([{ ...night, location_name: input }], now)?.room,
      room
    );
  }
});

test('reads the next published night from a compact public calendar request', async () => {
  let requested: URL | undefined;
  const start = new Date(Date.now() + 86400000).toISOString();
  const upcoming = await getNextHackNight((async (url: string) => {
    requested = new URL(url);
    return Response.json({ docs: [{ ...night, start }] });
  }) as typeof fetch);
  assert.ok(requested);
  assert.equal(requested.origin, 'https://events.purduehackers.com');
  assert.equal(
    requested.searchParams.get('where[eventType][equals]'),
    'hack-night'
  );
  assert.equal(requested.searchParams.get('sort'), 'start');
  assert.match(
    requested.searchParams.get('where[start][greater_than]')!,
    /^\d{4}-\d{2}-\d{2}$/
  );
  assert.equal(upcoming?.room, 'BHEE 270/280');
  assert.equal(upcoming?.start, Date.parse(start));
});
