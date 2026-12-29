---
question: 'How can I turn a letter into a crisp pixel mosaic in p5.js?'
title: 'Turn a letter into a pixel mosaic | Purdue Hackers'
description: 'Draw your initial on a tiny grid in p5.js and enlarge it without blurring the edges. Try a 20 by 20 design for a Hack Night badge at Purdue.'
heading:
  - 'Pixel'
  - 'mosaic'
lead: 'Make a mosaic of your initial by drawing it on a tiny canvas and blowing it up to 20 times its size. Try a P for Purdue, then swap in your own letter.'
action:
  label: 'Draw your initial'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/pixel-mosaic.webp'
alt: 'A yellow capital P rises from an angled grid of 20 by 20 charcoal tiles.'
jump: 'Keep the squares sharp'
section: 'Tiny type'
summary: 'We’ll use two canvases. A little one holds the letter, and the big one shows the finished mosaic. Each pixel in the little canvas becomes a square you can see from across a table.'
inset:
  label: 'Grid math'
  text: 'A 20 by 20 grid gives you 400 tiles. On a canvas 400 pixels wide, a single tile spans 20 pixels and a three-tile accent spans 60.'
next:
  - label: 'Draw a grid of wind directions'
    href: '/creative-coding/flow-field/'
  - label: 'Give your letters an isometric tilt'
    href: '/tools/scribe/'
---

### Make a second canvas

Keep the 400 by 400 canvas in the [p5.js editor](https://editor.p5js.org/). Delete the whole `draw()` function. Inside `setup()`, below `createCanvas(400, 400)`, add `const tile = createGraphics(20, 20)` and then `tile.pixelDensity(1)` on a new line. This gives you a [small drawing surface](https://p5js.org/reference/p5/createGraphics/) offscreen.

### Set one letter

On separate lines inside `setup()`, add `tile.background(20)`, `tile.fill('gold')`, `tile.textSize(20)` and `tile.text('P', 3, 17)`. The 3 sets the left margin and the 17 places the baseline near the bottom. Move a wide letter like W closer to the left edge.

### Enlarge the tiles

Finish `setup()` with `noSmooth()` followed by `image(tile, 0, 0, 400, 400)` on the next line. Press Play. Try removing [noSmooth()](https://p5js.org/reference/p5/noSmooth/) and running it again to see the difference along the curve of the P. Which version would you wear on a [Hack Night badge](/hack-night/badge-design/)?
