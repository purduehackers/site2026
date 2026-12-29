---
question: 'How do I draw a flow field with Perlin noise in p5.js?'
title: 'Draw a flow field with p5.js noise | Purdue Hackers'
description: 'Make a field of 400 tiny wind vanes in p5.js. Change the scale of Perlin noise to see how neighboring marks turn together across your drawing.'
heading:
  - 'Draw a'
  - 'flow field'
lead: 'Use Perlin noise to pick an angle for each of 400 tiny wind vanes. Nearby vanes point in similar directions, so you can trace the wind across the grid.'
action:
  label: 'Open the p5.js Web Editor'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/flow-field.webp'
alt: 'Four hundred yellow and silver lines with dotted tips turn in groups across a dark contour map.'
jump: 'Turn a grid into a wind map'
section: 'Wind vanes'
summary: 'We’ll draw one vane per frame, starting in the top left. The gold dot at the tip tells you which way the wind blows.'
inset:
  label: 'Check the grid'
  text: 'The first row runs from (10, 10) to (390, 10). Vane 21 starts a new row at (10, 30). The last one lands at (390, 390).'
next:
  - label: 'Save a favorite generative poster'
    href: '/creative-coding/generative-poster/'
  - label: 'Draw a day in a grid'
    href: '/lightning-time/day-poster/'
---

### Fill in the map

In the [p5.js Web Editor](https://editor.p5js.org/), replace the contents of `sketch.js` with this sketch. Press Play and watch the rows fill in.

```javascript
const zoom = 100;

function setup() {
  createCanvas(400, 400);
  background(20);
  noiseSeed(8);
}

function draw() {
  const i = frameCount - 1;
  const x = 10 + (i % 20) * 20;
  const y = 10 + floor(i / 20) * 20;
  translate(x, y);
  rotate(TWO_PI * noise(x / zoom, y / zoom));

  stroke('silver');
  line(-8, 0, 8, 0);
  noStroke();
  fill('gold');
  circle(8, 0, 4);
  if (i === 399) noLoop();
}
```

### Read a row

The first two vanes sit at x = 10 and x = 30. Divide by 100 and [`noise()`](https://p5js.org/reference/p5/noise/) gets 0.1 and 0.3, just 0.2 apart. We multiply each result by `TWO_PI`, one full turn in radians. A result of 0.25 gives the vane a quarter turn. Its gold tip points down.

### Change the wind

Set `zoom` to `250` and press Play again. The samples are now 0.08 apart. Look for bigger patches of vanes pointing the same way. Leave `noiseSeed(8)` alone so you’re zooming in on the same field.
