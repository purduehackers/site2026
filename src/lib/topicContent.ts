import type { Root } from 'hast';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import { resolveLink } from './topicPaths';

// Only text, headings and inline Markdown. Raw HTML is discarded.
// Resolve links against the same build as the directory and sitemap.
export function renderTopic(markdown: string, published: ReadonlySet<string>) {
  const processor = unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(() => (tree: Root) => {
      visit(tree, 'element', (element) => {
        if (element.tagName === 'img')
          throw new Error('Use a dedicated guide illustration');
        if (element.tagName === 'a') {
          const destination = resolveLink(
            String(element.properties.href),
            published
          );
          if (destination.inline === false) {
            element.tagName = 'span';
            element.properties = {};
          } else {
            element.properties.href = destination.href;
          }
        }
      });
    })
    .use(rehypeStringify);
  return String(processor.processSync(markdown));
}

// Advance widths in hundredths of an em for the site's PixelHackers face.
// Reserve room for the illustration before font loading, including on mobile.
const widths = new Map(
  [
    ['.,:', 20],
    ['I!', 25],
    [' ()', 30],
    ['1-', 40],
    ['/', 45],
    ['+', 50],
    ['FJL?', 55],
    ['27EKPSTYZ', 60],
    ['0345689ABRUVX', 65],
    ['CDHN&', 70],
    ['GOQ', 75],
    ['M', 85],
    ['W', 95],
  ].flatMap(([chars, units]) =>
    Array.from(String(chars), (c) => [c, Number(units)] as const)
  )
);

export function typeSize(lines: string[], available: number, maximum: number) {
  const widest = Math.max(
    ...lines.map((line) =>
      Array.from(line.toUpperCase()).reduce(
        (sum, char) => sum + (widths.get(char) ?? 100),
        0
      )
    )
  );
  return Math.min(maximum, (available * 100) / widest).toFixed(2) + 'vw';
}
