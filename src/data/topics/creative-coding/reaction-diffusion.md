---
question: 'How can I make a reaction-diffusion pattern in p5.js?'
title: 'Draw reaction-diffusion patterns in p5.js | Purdue Hackers'
description: 'Start with a grid of random dots and watch gold islands form. Use two arrays to update every dot at once, then see what happens without diffusion.'
heading:
  - 'Islands'
  - 'of dots'
lead: 'Let each dot drift toward the average size of its four neighbors while a second rule pulls it toward full size or zero. Watch gold islands form in 120 frames.'
action:
  label: 'Get the island sketch'
  href: '#code'
photo: '../../../assets/topics/art/creative-coding/reaction-diffusion.webp'
alt: 'Two stacked sample grids show swirling yellow islands above a stippled gray pattern.'
jump: 'How the dots pick a size'
section: 'Four votes'
summary: 'Each dot has a value between −1 and 1. Zero gives you a dot four pixels across. At 1 it fills the width of its square. At −1 it disappears.'
inset:
  label: 'One dot at zero'
  text: 'A dot at zero has neighbors at 1, 1, 1 and −1. Their average is 0.5. The dot moves 40% of the way there, to 0.2. Its diameter grows to 4.8 pixels.'
next:
  - label: 'Draw a flow field with noise'
    href: '/creative-coding/flow-field/'
  - label: 'Shade a sphere with two inks'
    href: '/creative-coding/palette-dither/'
---

### Start with static

Replace `sketch.js` in the [p5.js Web Editor](https://editor.p5js.org/) with this code. Press Play. We picked 270 for the [seed](https://p5js.org/reference/p5/randomSeed/), after one of our Hack Night rooms at Purdue. Run it again and the same specks gather into the same islands.

```javascript
const n = 48
let dots

function setup() {
  createCanvas(384, 384)
  noStroke()
  fill('gold')
  randomSeed(270)
  dots = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => random(-1, 1))
  )
}

function draw() {
  background(22)
  const next = dots.map((row, y) =>
    row.map((v, x) => {
      circle(8 * x + 4, 8 * y + 4, 4 * (v + 1))
      const sides = row[(x + n - 1) % n] + row[(x + 1) % n]
      const above = dots[(y + n - 1) % n][x]
      const below = dots[(y + 1) % n][x]
      const mean = (sides + above + below) / 4
      const spread = 0.4 * (mean - v)
      const reaction = 0.2 * v * (1 - v * v)
      return v + spread + reaction
    })
  )
  dots = next
  if (frameCount === 120) noLoop()
}
```

### Give every dot the same map

Read from `dots` and write into `next`. This is double buffering. If you changed the top row in place, the second row would read a mix of old and new sizes. The `%` wraps the edges so the top row can look up and see the bottom row.

### Take away the neighbors

Change the return line to `return v + reaction` and run it again. The reaction pushes positive values toward 1 and negative ones toward −1. You’ll get a spray of dots. Put `spread` back to see diffusion pull each value toward the neighborhood average and join dots into islands.
