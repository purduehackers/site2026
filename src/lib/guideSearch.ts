// Keep the same spelling rules for the build-time index and the search box.
export function guideWords(text: string) {
  return text
    .toLowerCase()
    .replace(/^\s*purdue hackers\s*$/, 'community')
    .replace(/^\s*lt\s*$/, 'lightning time')
    .replace(/\bee\s*(270|280n?)\b/g, 'bhee $1')
    .replace(
      /\b(?:where(?:[’']s| is| are)|how (?:do|can) i get to)\b/g,
      'location'
    )
    .replace(
      /\b(?:when(?:[’']s| is| are| does)|what (?:day|time))\b/g,
      'schedule'
    )
    .replace(/[’']s\b/g, '')
    .replace(/[’']/g, '')
    .replace(/(?:micro|[µμu])[ -]?grant/g, 'grant')
    .replace(/\b3[ -]?d(?=print|\b)/g, '3d ')
    .replace(/\bmakers?[ -]?spaces?\b/g, 'makerspace')
    .replace(/\b(hack|commit|open)(nights?|overflow|source)\b/g, '$1 $2')
    .replace(/\b(hack[ -]nights?|makerspace) times?\b/g, '$1 schedule')
    .replace(
      /\b(?:co[ -]founder|team[ -]mate|start[ -]up|print[ -]hive|web[ -]ring|check[ -]point|solid works|vs code|esp 32|micro:bit|p5\.js)/g,
      (name) => name.replace(/[ :.-]/g, '')
    )
    .replace(/\bfusion 360\b/g, 'fusion')
    .replace(/\bgam(?:ing|e development)\b/g, 'game')
    .replace(/\bjoining\b/g, 'join')
    .replace(/\bprint(?:ers?|s|ing|ed)\b/g, 'print')
    .replace(/\b(?:non[ -]?coding|no[ -]?code|without coding)\b/g, 'no code')
    .replace(
      /\b(a|an|and|are|at|can|could|do|does|for|from|how|i|in|is|it|me|my|of|on|or|should|the|to|what|with|your|purdue|hackers?)\b/g,
      ' '
    )
    .replace(/\b([a-z]{2,})ies\b/g, '$1y')
    .replace(/\b([a-z0-9]{3,})s\b/g, (word, stem) =>
      /(?:ss|is|us)$/.test(word) ? word : stem
    )
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

// Common ways to ask for these guides that aren't in their headlines.
const aliases = new Map([
  [
    'hack-night/first-visit',
    'when where location address time schedule hours start join beginner directions bring',
  ],
  ['hack-night/next-date', 'when where location schedule start tonight'],
  ['makerspace/hours', 'when where location address schedule access'],
  ['purdue/bhee-rooms', 'electrical engineering BHEE 270 280 280N'],
  ['3d-printing/materials', 'FDM'],
  ['games/one-button-game', 'video game'],
  ['games/platform-jump', 'video game'],
  ['hack-night/badge-design', 'stamp badge design'],
  ['3d-printing/submit', 'where'],
  ['hardware/3d-printed-enclosures', 'box case'],
  ['projects/choose-an-idea', 'beginner'],
  ['projects/teammates', 'meet people find cofounder'],
  ['founders/cofounder-trial', 'find cofounder'],
  ['vs/bechtel', 'CNC'],
  ['vs/id-or-passport', 'account'],
]);

export function guideIndex(
  label: string,
  id: string,
  question: string,
  title: string
) {
  return new Set(
    guideWords([label, id, question, title, aliases.get(id)].join(' '))
  );
}

export function supplementalWords(index: Set<string>, description: string) {
  const extra = new Set(
    guideWords(
      description.replace(
        /\b(about|after|before|bring|check|choose|each|find|first|give|have|into|keep|make|next|other|part|right|some|that|their|then|this|what|when|where|which|will|yourself)\b/gi,
        ' '
      )
    )
  );
  return (
    [...extra]
      .filter(
        (word) =>
          !index.has(word) &&
          (word.length > 3 ||
            /\d/.test(word) ||
            description.includes(word.toUpperCase()))
      )
      .join(' ') || undefined
  );
}

type Entry = { topic: string; words: Set<string>; extra: string[] };

// Topic names open the corresponding section. Otherwise prefer direct
// matches, then prefixes as the user types, then description keywords.
export function searchGuides<T extends Entry>(entries: T[], query: string) {
  const terms = guideWords(query);
  const phrase = terms.join(' ');
  const topic = entries.filter((entry) => entry.topic === phrase);
  if (topic.length) return new Set(topic);
  const exact = entries.filter(({ words }) =>
    terms.every((term) => words.has(term))
  );
  if (exact.length) return new Set(exact);
  const prefix = (word: string) => (token: string) => token.startsWith(word);
  const direct = entries.filter(({ words }) =>
    terms.every((term) => [...words].some(prefix(term)))
  );
  if (direct.length) return new Set(direct);
  return new Set(
    entries.filter(({ words, extra }) =>
      terms.every((term) => [...words, ...extra].some(prefix(term)))
    )
  );
}
