---
question: 'How do I draw a two-color gradient with ordered dithering in p5.js?'
title: 'Dither a gradient with two colors in p5.js | Purdue Hackers'
description: 'Shade a gold moon for a Purdue poster with two inks. Repeat a tiny Bayer matrix across a gradient, then count the squares that light up at half brightness.'
heading:
  - 'Two inks'
  - 'five shades'
lead: 'You can get five shades out of gold and charcoal. Divide your picture into blocks of four squares and light up anywhere from zero to four of them in each block.'
action:
  label: 'Get the dithering code'
  href: '#code'
photo: '../../../assets/topics/art/creative-coding/palette-dither.webp'
alt: 'Square yellow pixels shade a sphere beside an enlarged two-by-two threshold matrix.'
jump: 'Where the gold squares go'
section: 'Half light'
summary: 'At half brightness, we want two gold squares in every block. Put them across a diagonal and you get a checkerboard. Put them in the same row and you get stripes.'
inset:
  label: 'The order matters'
  text: 'For a 2 by 2 block, try gold in the top left first, then the bottom right, then the top right. The bottom left comes on last.'
next:
  - label: 'Use the moon in a generative poster'
    href: '/creative-coding/generative-poster/'
  - label: 'Make a crisp pixel mosaic'
    href: '/creative-coding/pixel-mosaic/'
---

### Draw a moon for a Purdue poster

Paste this into `sketch.js` in the [p5.js Web Editor](https://editor.p5js.org/) in place of the starter code. Press Play. Look for a solid gold patch toward the upper left of the moon and scattered squares near the bottom.

```javascript
const ranks = [[0, 2], [3, 1]]

function setup() {
  createCanvas(400, 400)
  background(22)
  noStroke()
  fill('gold')
  for (let y = 0; y < 100; y++) {
    for (let x = 0; x < 100; x++) {
      if (dist(x, y, 50, 50) > 44) continue
      const light = 1 - dist(x, y, 35, 32) / 78
      const cutoff = (ranks[y % 2][x % 2] + 0.5) / 4
      if (light > cutoff) square(4 * x, 4 * y, 4)
    }
  }
}
```

### Find the four cutoffs

The light fades with [distance](https://p5js.org/reference/p5/dist/) from the highlight. Ordered dithering gives each square a cutoff. The two rows of our Bayer matrix repeat across the moon because `% 2` alternates between 0 and 1. Add half a step to each rank and divide by four to get 0.125, 0.375, 0.625 and 0.875.

### Test a flat gray

Replace the whole `const light` line with `const light = 0.5`. Only ranks 0 and 1 turn gold. Set the ranks to `[[0, 1], [3, 2]]` and run it again. You should see horizontal stripes inside the same circle.
