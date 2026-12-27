const EVENTS = 'https://events.purduehackers.com';
const dateLabel = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Indiana/Indianapolis',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});
const timeLabel = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Indiana/Indianapolis',
  hour: 'numeric',
  minute: '2-digit',
});

type Listing = {
  eventType?: unknown;
  published?: unknown;
  slug?: unknown;
  start?: unknown;
  location_name?: unknown;
};

// The calendar includes a venue label with the building and room numbers.
// Use the rooms on the page and retain other locations for offsite meetings.
function roomLabel(value: unknown) {
  if (typeof value !== 'string') return '';
  const label = value.trim();
  const room = label.match(
    /\bBHEE\s+[0-9]{3}[A-Z]?(?:\s*(?:\/|&|and|,)\s*(?:BHEE\s+)?[0-9]{3}[A-Z]?)*/i
  );
  if (room) return room[0];
  if (/^(?:the\s+)?(?:purdue\s+)?hive\b/i.test(label)) return '';
  return label;
}

export function nextHackNight(list: unknown, now: number) {
  if (!Array.isArray(list)) return null;
  const options = list.flatMap((entry: Listing) => {
    if (
      !entry ||
      entry.eventType !== 'hack-night' ||
      entry.published !== true ||
      typeof entry.slug !== 'string' ||
      !/^[a-z0-9][a-z0-9.-]*$/i.test(entry.slug) ||
      typeof entry.start !== 'string'
    )
      return [];
    const start = Date.parse(entry.start);
    if (!Number.isFinite(start) || start <= now) return [];
    return [
      {
        start,
        time:
          dateLabel.format(start) +
          ' at ' +
          timeLabel.format(start).replace(':00', '').replace(/\s/g, ' '),
        room: roomLabel(entry.location_name),
        href: EVENTS + '/events/hack-night/' + entry.slug,
      },
    ];
  });
  return options.sort((a, b) => a.start - b.start)[0] ?? null;
}

// Serve this with the site's hourly ISR. Request a small, cacheable public
// projection from Events. Never guess the next date or venue during breaks.
export async function getNextHackNight(fetcher = fetch) {
  const query = new URLSearchParams({
    'where[eventType][equals]': 'hack-night',
    // One cache key per UTC day. Filter out meetings that already began today below.
    'where[start][greater_than]': new Date().toISOString().slice(0, 10),
    sort: 'start',
    limit: '5',
    depth: '0',
  });
  for (const field of [
    'eventType',
    'published',
    'slug',
    'start',
    'location_name',
  ])
    query.set('select[' + field + ']', 'true');
  try {
    const result = await fetcher(EVENTS + '/api/events?' + query, {
      signal: AbortSignal.timeout(2200),
    });
    if (result.ok)
      return nextHackNight((await result.json())?.docs, Date.now());
    console.warn('Hack Night calendar returned HTTP', result.status);
  } catch (error) {
    // Leave the calendar's next-event link available during an outage.
    console.warn(
      'Hack Night calendar unavailable',
      error instanceof Error ? error.name : 'network'
    );
  }
  return null;
}
