---
question: 'How do I draw a skyline in one continuous line with p5.js?'
title: 'Draw a skyline in a single pen stroke | Purdue Hackers'
description: 'Sketch a Purdue skyline in p5.js from eight sample heights. Give each rooftop two corners so one line can trace all the steps without lifting the pen.'
heading:
  - 'One line'
  - 'eight roofs'
lead: 'Write down the heights of eight buildings from left to right. Give each roof two points at the same height. To reach the next roof, move the pen straight up or down.'
action:
  label: 'Get the skyline sketch'
  href: '#code'
photo: '../../../assets/topics/art/creative-coding/plotter-path.webp'
alt: 'A pencil draws a continuous yellow skyline over a drafting grid.'
jump: 'How to keep the pen down'
section: 'One stroke'
summary: 'Pick a stretch of campus you can see from a window at Purdue. Trace the top edge with your finger. When you reach a gap between buildings, drop to the ground and keep going.'
inset:
  label: 'The first two roofs'
  text: 'Start at (20, 220). Go up to (20, 160), right to (70, 160), up to (70, 120) and right to (120, 120). Your pen has traveled 200 pixels.'
next:
  - label: 'Mirror a freehand stroke'
    href: '/creative-coding/mouse-brush/'
  - label: 'Set the bounds of an SVG'
    href: '/design/svg-viewbox/'
---

### Give the pen a starting point

In the [p5.js Web Editor](https://editor.p5js.org/), put this in place of everything in `sketch.js` and press Play. Follow the gold line from the bottom left. You’ll climb the tallest building just before the gap.

```javascript
const roofs = [60, 100, 70, 180, 0, 90, 130, 50]

function setup() {
  createCanvas(440, 240)
  background(22)
  noFill()
  stroke('gold')
  strokeWeight(3)

  let x = 20
  beginShape()
  vertex(x, 220)
  for (const h of roofs) {
    vertex(x, 220 - h)
    x += 50
    vertex(x, 220 - h)
  }
  vertex(x, 220)
  endShape()
}
```

### Look for diagonals

Each [vertex](https://p5js.org/reference/p5/vertex/) adds one point to the path. The first one in the loop changes only the height. The second moves 50 pixels to the right. Delete the first one and run it again to see the pen cut straight across the corners.

### Make room for a street

Restore both points. Change the third height from `70` to `0`. You’ve given the tower a street on each side. Keep [`endShape()`](https://p5js.org/reference/p5/endShape/) empty so the pen stops at the last wall. Adding `CLOSE` would draw a line back across both streets.
