// Pixel-art blood splats used as photo masks. Each spray is planned up front
// as timed paint dabs on a coarse grid (heavy drops that pile into a core,
// needle streaks fanning out, fine mist, drips running down), with its own
// randomly rolled style so no two look alike. The dabs land over time; the
// photo shows through the paint, centred on the core and shaping it, and
// dithers out into the show's colour past it. Splats stack until cleared.

import { BAYER_4, haloSvg } from '../utils/dither';

const PX = 6; // css px per splat pixel
const BLOCK = 2.5; // splat pixels per block when scrolling dissolves them
const FADE = 0.5; // seconds for that dissolve
const ACTIVE = 3; // most splats animating at once; older ones finish early
const DITHER = 3; // dither dots per splat pixel, across

type Dab = { t: number; x: number; y: number; r: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);
// bell curve, roughly -1..1
const bell = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

/**
 * Spray from (ox, oy) toward (tx, ty), in grid cells; h is the grid height.
 * The spray is stretched about its core to the photo's aspect ratio.
 */
function plan(
  ox: number,
  oy: number,
  tx: number,
  ty: number,
  h: number,
  aspect: number
) {
  const style = {
    spread: rand(0.25, 0.85), // cone width
    core: rand(0.07, 0.16), // drop size, share of the throw
    drops: Math.round(rand(60, 180)),
    reach: rand(0.4, 0.7), // where the core lands along the throw
    clusters: 1 + Math.floor(Math.random() * 3),
    needles: Math.round(rand(30, 260)),
    needleLen: rand(0.08, 0.3),
    mist: Math.round(rand(150, 900)),
    drips: Math.floor(rand(0, 16)),
  };
  const dabs: Dab[] = [];
  const D = Math.hypot(tx - ox, ty - oy);
  const base = Math.atan2(ty - oy, tx - ox);
  const along = (a: number, s: number) => [
    ox + Math.cos(base + a) * s,
    oy + Math.sin(base + a) * s,
  ];
  const flight = (s: number) => 0.02 + (s / D) * 0.1 + Math.random() * 0.02;

  // core: heavy drops land in one to three masses, each drop with ragged
  // lobes and a short smear in its direction of travel
  const clusters = Array.from({ length: style.clusters }, (_, i) => ({
    a: i ? bell() * style.spread : 0,
    s: D * (style.reach + (i ? bell() * 0.2 : 0)),
  }));
  const Rc = D * style.core;
  const blobs: Dab[] = [];
  for (let i = 0; i < style.drops; i++) {
    const c = clusters[i % clusters.length];
    const a = c.a + bell() * style.spread * 0.6;
    const s = c.s + D * bell() * 0.25;
    const [x, y] = along(a, s);
    const r = Rc * (0.2 + 0.8 * Math.random() ** 1.5);
    const t = flight(s);
    const blob = { t, x, y, r };
    dabs.push(blob);
    blobs.push(blob);
    for (let j = 0; j < 5; j++) {
      const la = Math.random() * Math.PI * 2;
      const lo = r * rand(0.5, 1.1);
      dabs.push({
        t: t + 0.01,
        x: x + Math.cos(la) * lo,
        y: y + Math.sin(la) * lo,
        r: r * rand(0.2, 0.55),
      });
    }
    const len = r * rand(1, 3);
    for (let k = 0; k < len; k += 0.5) {
      dabs.push({
        t: t + (k / len) * 0.03,
        x: x + Math.cos(base + a) * (r + k),
        y: y + Math.sin(base + a) * (r + k),
        r: r * 0.45 * (1 - k / len),
      });
    }
  }

  // needles: fast drops hit at a glancing angle and smear into thin streaks
  // that thicken toward a bead at the far end
  for (let i = 0; i < style.needles; i++) {
    const a = bell() * style.spread * 1.3;
    const s = D * rand(style.reach * 0.8, 1.4);
    const [x, y] = along(a, s);
    const hd = base + a + bell() * 0.08;
    const len = D * rand(0.2, 1) * style.needleLen * (s / D);
    const w = rand(0.7, 2.2);
    const t = flight(s);
    for (let k = 0; k <= len; k += 0.5) {
      const u = k / len;
      dabs.push({
        t: t + u * 0.03,
        x: x + Math.cos(hd) * k,
        y: y + Math.sin(hd) * k,
        r: w * (0.35 + 0.65 * u),
      });
    }
    dabs.push({
      t: t + 0.03,
      x: x + Math.cos(hd) * len,
      y: y + Math.sin(hd) * len,
      r: w * 1.25,
    });
  }

  // mist: single specks, dense near the core and thinning out past it
  for (let i = 0; i < style.mist; i++) {
    const s = D * (0.25 + Math.abs(bell()) * 1.2);
    const [x, y] = along(rand(-1, 1) * style.spread * 1.6, s);
    dabs.push({ t: flight(s), x, y, r: rand(0.4, 1.4) });
  }

  // the core's centre (weighted to the big drops) and reach, for the photo
  let cx = 0, cy = 0, wsum = 0;
  for (const b of blobs) {
    cx += b.x * b.r * b.r;
    cy += b.y * b.r * b.r;
    wsum += b.r * b.r;
  }
  cx /= wsum;
  cy /= wsum;
  let R = 0;
  for (const b of blobs) R = Math.max(R, Math.hypot(b.x - cx, b.y - cy) + b.r);

  // stretch to the photo's shape, keeping the area: thin photo, thin splat
  const sx = Math.sqrt(aspect);
  for (const d of dabs) {
    d.x = cx + (d.x - cx) * sx;
    d.y = cy + (d.y - cy) / sx;
  }

  // drips: the heaviest drops run down the wall, slowing as they go
  blobs.sort((p, q) => q.r - p.r);
  for (const b of blobs.slice(0, style.drips)) {
    const len = h * rand(0.08, 0.4);
    const w = Math.min(Math.max(b.r * 0.3, 0.9), 2.2);
    const t0 = 0.3 + Math.random() * 0.25;
    const dur = rand(0.6, 1.5);
    let x = b.x + bell() * b.r * 0.4;
    for (let k = 0; k <= len; k += 0.5) {
      const u = k / len;
      x += bell() * 0.12;
      dabs.push({ t: t0 + dur * u * u, x, y: b.y + b.r * 0.6 + k, r: w });
    }
    dabs.push({ t: t0 + dur, x, y: b.y + b.r * 0.6 + len, r: w * 1.5 });
  }

  return { dabs: dabs.sort((p, q) => p.t - q.t), cx, cy, R, sx };
}

type Layer = {
  grid: ImageData;
  photo: HTMLCanvasElement; // the photo, dithered out at its edge
  color: string;
  dabs: Dab[];
  i: number;
  start: number;
};

let layers: Layer[] = []; // splats still landing
let gen = 0; // bumped by clearSplats, to drop splats still loading
let W = 0, H = 0, dpr = 1;
let running = false;
let loading = false; // one splat prepares at a time; extra clicks drop
const pool: HTMLCanvasElement[] = []; // photo canvases to reuse
let target: HTMLCanvasElement;
let reveal = 1; // scroll dissolve, 0..1
let originX = 0, originY = 0; // where the last splat came from, in cells
let jitter = new Float32Array(0); // per dissolve block
const blocks = document.createElement('canvas');
const fadeMask = document.createElement('canvas');
// the hole kept around the front logo, in css px: centre and diameter
let hole: [number, number, number] | undefined;
const holeImg = new Image();
holeImg.src = 'data:image/svg+xml,' + encodeURIComponent(haloSvg);
const mask = document.createElement('canvas'); // one grid, 1 cell = 1 px
const scratch = document.createElement('canvas'); // one splat at full size
const done = document.createElement('canvas'); // splats that have landed

function draw(target: CanvasRenderingContext2D, L: Layer) {
  mask.getContext('2d')!.putImageData(L.grid, 0, 0);
  const s = scratch.getContext('2d')!;
  s.globalCompositeOperation = 'source-over';
  s.clearRect(0, 0, scratch.width, scratch.height);
  s.imageSmoothingEnabled = false;
  s.drawImage(mask, 0, 0, W * PX * dpr, H * PX * dpr);
  s.globalCompositeOperation = 'source-in';
  s.fillStyle = L.color;
  s.fillRect(0, 0, scratch.width, scratch.height);
  s.globalCompositeOperation = 'source-atop';
  s.drawImage(L.photo, 0, 0);
  target.drawImage(scratch, 0, 0);
}

// Show everything, through the scroll dissolve: blocks clear in a ring that
// spreads out from the logo, with some jitter.
function compose() {
  const ctx = target.getContext('2d')!;
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, target.width, target.height);
  ctx.drawImage(done, 0, 0);
  for (const L of layers) draw(ctx, L);
  if (hole && holeImg.complete) {
    const [x, y, size] = hole;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(holeImg, (x - size / 2) * dpr, (y - size / 2) * dpr, size * dpr, size * dpr);
    ctx.globalCompositeOperation = 'source-over';
  }
  if (reveal >= 1 || !W) return;
  const bw = Math.ceil(W / BLOCK);
  const bh = Math.ceil(H / BLOCK);
  if (jitter.length !== bw * bh) {
    jitter = Float32Array.from({ length: bw * bh }, Math.random);
    blocks.width = bw;
    blocks.height = bh;
  }
  const ox = originX / BLOCK;
  const oy = originY / BLOCK;
  const far = Math.hypot(Math.max(ox, bw - ox), Math.max(oy, bh - oy));
  const img = new ImageData(bw, bh);
  for (let j = 0; j < bh; j++)
    for (let i = 0; i < bw; i++) {
      const out = Math.hypot(i + 0.5 - ox, j + 0.5 - oy) / far;
      const d = 0.3 * jitter[j * bw + i] + 0.7 * (1 - out);
      if (reveal > d) img.data[(j * bw + i) * 4 + 3] = 255;
    }
  blocks.getContext('2d')!.putImageData(img, 0, 0);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(blocks, 0, 0, bw * BLOCK * PX * dpr, bh * BLOCK * PX * dpr);
  ctx.globalCompositeOperation = 'source-over';
}

function paint(grid: ImageData, { x, y, r }: Dab) {
  r = Math.max(r, 0.71); // always at least one cell
  for (let j = Math.floor(y - r); j <= y + r; j++) {
    if (j < 0 || j >= H) continue;
    for (let i = Math.floor(x - r); i <= x + r; i++) {
      if (i < 0 || i >= W) continue;
      const dx = i + 0.5 - x;
      const dy = j + 0.5 - y;
      if (dx * dx + dy * dy <= r * r) grid.data[(j * W + i) * 4 + 3] = 255;
    }
  }
}

function bake(L: Layer) {
  while (L.i < L.dabs.length) paint(L.grid, L.dabs[L.i++]);
  draw(done.getContext('2d')!, L);
  pool.push(L.photo);
}

function run() {
  if (running) return;
  running = true;
  const instant = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frame = (now: number) => {
    for (const L of layers) {
      const t = instant ? Infinity : (now - L.start) / 1000;
      while (L.i < L.dabs.length && L.dabs[L.i].t <= t)
        paint(L.grid, L.dabs[L.i++]);
    }
    // landed splats are baked once, so they cost nothing per frame
    for (const L of layers) if (L.i === L.dabs.length) bake(L);
    layers = layers.filter((L) => L.i < L.dabs.length);
    compose();
    if (layers.length) requestAnimationFrame(frame);
    else running = false;
  };
  requestAnimationFrame(frame);
}

/** Keep the paint off a circle at (x, y) of `size` across, in css px. */
export function holeSplats(x: number, y: number, size: number) {
  hole = [x, y, size];
  if (target && W && !running) compose();
}

/** Dissolve every splat away in blocks, then wipe. */
export function dissolveSplats() {
  if (!target) return;
  const g = gen;
  const start = performance.now();
  const step = (now: number) => {
    if (g !== gen) return;
    reveal = 1 - (now - start) / 1000 / FADE;
    if (reveal <= 0) return clearSplats();
    compose();
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Wipe every splat. */
export function clearSplats() {
  gen++;
  reveal = 1;
  for (const L of layers) pool.push(L.photo);
  layers = [];
  done.getContext('2d')!.clearRect(0, 0, done.width, done.height);
  target?.getContext('2d')!.clearRect(0, 0, target.width, target.height);
}

/** Splat `photo` (paint in `color`) from (ox, oy) toward (tx, ty), css px. */
export async function addSplat(
  canvas: HTMLCanvasElement,
  ox: number,
  oy: number,
  tx: number,
  ty: number,
  photo: string,
  color: string
) {
  if (loading) return;
  loading = true;
  target = canvas;
  const g = gen;
  const img = new Image();
  img.src = photo;
  await img.decode().catch(() => {});
  loading = false;
  if (g !== gen || !img.naturalWidth) return;

  // (re)size everything to the canvas; a new size starts over
  const cw = canvas.clientWidth;
  const ch = canvas.clientHeight;
  dpr = window.devicePixelRatio || 1;
  const w = Math.round(cw * dpr);
  const h = Math.round(ch * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    for (const c of [canvas, scratch, done]) {
      c.width = w;
      c.height = h;
    }
    layers = [];
    pool.length = 0;
  }
  W = Math.ceil(cw / PX);
  H = Math.ceil(ch / PX);
  mask.width = W;
  mask.height = H;

  const aspect = Math.min(Math.max(img.naturalWidth / img.naturalHeight, 0.4), 2.5);
  originX = ox / PX;
  originY = oy / PX;
  const { dabs, cx, cy, R, sx } = plan(
    ox / PX,
    oy / PX,
    tx / PX,
    ty / PX,
    H,
    aspect
  );

  // the photo fills an ellipse of its own shape around the core, solid in
  // the middle and dithered out to the show's colour at the edge
  const rx = R * 2 * sx;
  const ry = (R * 2) / sx;
  const fw = W * DITHER;
  const fh = H * DITHER;
  const fade = new ImageData(fw, fh);
  const j0 = Math.max(Math.floor((cy - ry) * DITHER), 0);
  const j1 = Math.min(Math.ceil((cy + ry) * DITHER), fh);
  const i0 = Math.max(Math.floor((cx - rx) * DITHER), 0);
  const i1 = Math.min(Math.ceil((cx + rx) * DITHER), fw);
  for (let j = j0; j < j1; j++)
    for (let i = i0; i < i1; i++) {
      const d = Math.hypot(
        ((i + 0.5) / DITHER - cx) / rx,
        ((j + 0.5) / DITHER - cy) / ry
      );
      if ((1 - d) / 0.45 > (BAYER_4[j % 4][i % 4] + 0.5) / 16)
        fade.data[(j * fw + i) * 4 + 3] = 255;
    }
  fadeMask.width = fw;
  fadeMask.height = fh;
  fadeMask.getContext('2d')!.putImageData(fade, 0, 0);
  const photoLayer = pool.pop() ?? document.createElement('canvas');
  photoLayer.width = w; // also clears a reused one
  photoLayer.height = h;
  const p = photoLayer.getContext('2d')!;
  const iw = rx * 2 * PX * dpr;
  const ih = ry * 2 * PX * dpr;
  const scale = Math.max(iw / img.naturalWidth, ih / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  p.drawImage(img, cx * PX * dpr - dw / 2, cy * PX * dpr - dh / 2, dw, dh);
  p.globalCompositeOperation = 'destination-in';
  p.imageSmoothingEnabled = false;
  p.drawImage(fadeMask, 0, 0, W * PX * dpr, H * PX * dpr);

  layers.push({
    grid: new ImageData(W, H),
    photo: photoLayer,
    color,
    dabs,
    i: 0,
    start: performance.now(),
  });
  while (layers.length > ACTIVE) bake(layers.shift()!);
  run();
}
