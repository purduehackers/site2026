---
question: 'How can I turn a letter into a crisp pixel mosaic in p5.js?'
title: 'Turn a letter into a pixel mosaic | Purdue Hackers'
description: 'Draw your initial on a tiny grid in p5.js and enlarge it without blurring the edges. Try a 20 by 20 design for a Hack Night badge at Purdue.'
heading:
  - 'Pixel'
  - 'mosaic'
lead: 'Draw a P for Purdue on a 20 by 20 canvas. Turn off smoothing before you blow it up to 400 by 400 and each pixel becomes a crisp square.'
action:
  label: 'Open the p5.js Web Editor'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/pixel-mosaic.webp'
alt: 'A yellow capital P rises from an angled grid of 20 by 20 charcoal tiles.'
jump: 'Keep the squares sharp'
section: 'Tiny type'
summary: 'Look at the curve of the P. You should be able to count the steps along the edge, even where the gold fades into the background.'
inset:
  label: 'Grid math'
  text: 'A 20 by 20 grid gives you 400 tiles. On a canvas 400 pixels wide, a single tile spans 20 pixels and a three-tile accent spans 60.'
next:
  - label: 'Draw a grid of wind directions'
    href: '/creative-coding/flow-field/'
  - label: 'Give your letters an isometric tilt'
    href: '/tools/scribe/'
---

### Draw small

Open the [p5.js Web Editor](https://editor.p5js.org/), replace everything in `sketch.js` with this code and press Play.

```javascript
function setup() {
  createCanvas(400, 400);
  const tile = createGraphics(20, 20);
  tile.pixelDensity(1);
  tile.background(20);
  tile.fill('gold');
  tile.textSize(20);
  tile.text('P', 3, 17);

  noSmooth();
  image(tile, 0, 0, width, height);
}
```

### Count the steps

The letter sits on a [small drawing surface](https://p5js.org/reference/p5/createGraphics/) offscreen. `tile.pixelDensity(1)` keeps it at 20 pixels across, even on a high-resolution display. [`noSmooth()`](https://p5js.org/reference/p5/noSmooth/) keeps neighboring pixels from blending when `image()` stretches the letter to fill the canvas.

Delete the `noSmooth()` line and press Play again. Look at the same curve. The steps should blur together.

### Try your initial

Put `noSmooth()` back and swap the P for your initial. For a wide letter like W, try `tile.text('W', 0, 17)` to start at the left edge. If you’re sketching a [Hack Night badge](/hack-night/badge-design/), step back from the screen and check that you can still read the letter.
