---
question: 'How do I draw a flow field with Perlin noise in p5.js?'
title: 'Draw a flow field with p5.js noise | Purdue Hackers'
description: 'Make a field of 400 tiny wind vanes in p5.js. Change the scale of Perlin noise to see how neighboring marks turn together across your drawing.'
heading:
  - 'Draw a'
  - 'flow field'
lead: 'Imagine 400 tiny wind vanes on Purdue’s Memorial Mall. Give each vane a direction based on its position and watch a wind pattern appear as p5.js draws the rows.'
action:
  label: 'Start drawing in p5.js'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/flow-field.webp'
alt: 'Four hundred yellow and silver lines with dotted tips turn in groups across a dark contour map.'
jump: 'Turn a grid into a wind map'
section: 'Wind vanes'
summary: 'Our flow field gives every spot on a grid a direction. We’ll use Perlin noise to give nearby vanes similar angles. Change how far apart the samples are and you can go from a steady breeze to little swirls.'
inset:
  label: 'Check the grid'
  text: 'The first row runs from (10, 10) to (390, 10). Vane 21 starts a new row at (10, 30). The last one lands at (390, 390).'
next:
  - label: 'Save a favorite generative poster'
    href: '/creative-coding/generative-poster/'
  - label: 'Draw a day in a grid'
    href: '/lightning-time/day-poster/'
---

### Lay out 20 rows

In the [p5.js editor](https://editor.p5js.org/), move the background line into `setup()` below the 400 by 400 canvas. Add `noiseSeed(8)` on the next line. Inside the empty `draw()`, write `const i = frameCount - 1`, `const x = 10 + (i % 20) * 20` and `const y = 10 + floor(i / 20) * 20` on separate lines.

### Turn each vane

Continue in `draw()` with `translate(x, y)` and `rotate(TWO_PI * noise(x / 100, y / 100))`. On the next two lines, put `line(-8, 0, 8, 0)` and `circle(8, 0, 4)`. The little dot marks which way the vane points.

### Change the wind

End `draw()` with `if (i === 399) noLoop()` and press Play. Try changing both 100s to 250 and run it again. You’re sampling [noise](https://p5js.org/reference/p5/noise/) closer together. Look for bigger patches of vanes turning the same way.
