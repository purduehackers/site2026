/**
 * Regenerate only when the heading or hero image changes. All type and images
 * come from the site. Production serves these assets without a canvas runtime.
 */
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const src = fileURLToPath(new URL('../src', import.meta.url));
const topics = resolve(src, 'data/topics');
for (const font of ['PixelHackers', 'PolySans-Median']) {
  const bytes = await readFile(resolve(src, 'assets/fonts', font + '.woff2'));
  if (!GlobalFonts.register(bytes, font))
    throw new Error('Cannot load ' + font);
}

const width = 1200;
const height = 630;
const ink = '#fffbf1';
const yellow = '#ffee00';

// A stack of tabbed guides in the directory's own share image.
function drawDirectory(ctx) {
  function polygon(fill, points, width = 2) {
    ctx.beginPath();
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#090909';
    ctx.lineWidth = width;
    ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const p = (x, y) => [
      878 + (x - y) * 2.1,
      224 + (x + y) * 1.06 + (7 - i) * 27,
    ];
    const tab = -56 + i * 12;
    polygon('#393931', [p(-60, 69), p(60, 69), p(60, 73), p(-60, 73)]);
    polygon(i % 3 === 1 ? yellow : '#908e80', [
      p(-60, -65),
      p(60, -65),
      p(60, 69),
      p(-60, 69),
    ]);
    polygon(
      i === 7 ? yellow : ink,
      [
        p(-60, 65),
        p(-60, -65),
        p(tab, -65),
        p(tab + 3, -79),
        p(tab + 23, -79),
        p(tab + 26, -65),
        p(60, -65),
        p(60, 65),
      ],
      3
    );
    if (i === 7) {
      const pixels = [
        '1000001111',
        '1000001001',
        '1110001111',
        '0010001000',
        '0011111000',
        '0010000011',
        '0011111110',
      ];
      pixels.forEach((row, j) =>
        [...row].forEach((value, k) => {
          if (value === '0') return;
          const u = k * 9 - 45,
            v = j * 9 - 39;
          polygon(
            '#100f05',
            [p(u, v), p(u + 8, v), p(u + 8, v + 8), p(u, v + 8)],
            0.5
          );
        })
      );
      for (let k = 0; k < 2; k++)
        polygon('#171709', [
          p(-45, 40 + k * 6),
          p(32 - k * 28, 40 + k * 6),
          p(32 - k * 28, 42 + k * 6),
          p(-45, 42 + k * 6),
        ]);
    }
  }
}

async function card(heading, jump, dest, image) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, width, height);
  if (image) {
    ctx.drawImage(
      await loadImage(
        await sharp(image)
          .resize(620, 620, { fit: 'contain', background: 'black' })
          .png()
          .toBuffer()
      ),
      568,
      5,
      620,
      620
    );
  } else {
    drawDirectory(ctx);
  }
  ctx.fillStyle = ink;
  ctx.font = '23px PolySans-Median';
  ctx.fillText('Purdue Hackers', 58, 72);

  const lines = heading.map((line) => line.toUpperCase());
  ctx.font = '100px PixelHackers';
  const widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
  const size = Math.min(104, Math.floor(51900 / widest));
  ctx.font = size + 'px PixelHackers';
  ctx.shadowColor = '#000';
  ctx.shadowBlur = 17;
  lines.forEach((line, index) => {
    let x = 56;
    const y = 309 + size * (index * 0.9 - 0.06);
    if (line.startsWith('VS. ')) {
      ctx.fillStyle = yellow;
      ctx.fillText('VS.', x, y);
      x += ctx.measureText('VS. ').width;
      line = line.slice(4);
    }
    ctx.fillStyle = ink;
    ctx.fillText(line, x, y);
  });
  ctx.shadowBlur = 0;
  ctx.font = '28px PolySans-Median';
  ctx.fillStyle = yellow;
  ctx.fillText(jump, 60, 564, 530);
  await mkdir(dirname(dest), { recursive: true });
  await sharp(canvas.toBuffer('image/png')).webp({ quality: 86 }).toFile(dest);
}

await card(
  ['Explore', 'our guides'],
  'Building projects at Purdue',
  resolve(src, 'assets/topics/directory.webp')
);
for (const file of await readdir(topics, { recursive: true })) {
  if (!file.endsWith('.md')) continue;
  const path = resolve(topics, file);
  const source = await readFile(path, 'utf8');
  const { heading, photo, jump } = Bun.YAML.parse(source.split(/^---\s*$/m)[1]);
  const dest = resolve(
    src,
    'assets/topics/cards',
    file.replace(/\.md$/, '.webp')
  );
  await card(heading, jump, dest, resolve(dirname(path), photo));
}
