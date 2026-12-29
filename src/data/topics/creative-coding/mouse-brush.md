---
question: 'How can I make a drawing brush that mirrors my mouse in p5.js?'
title: 'Build a mirror brush in p5.js | Purdue Hackers'
description: 'Draw both wings of a butterfly with one mouse stroke. Make a mirror brush in p5.js that keeps your marks between frames and draws only while you drag.'
heading:
  - 'A mirror brush'
  - 'in p5.js'
lead: 'Draw both wings of a butterfly with a single stroke. Bring your mirror brush to Hack Night and see what other Purdue students draw with it.'
action:
  label: 'Build the brush'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/mouse-brush.webp'
alt: 'Yellow and white butterfly wings mirror each other across a dashed vertical line, with a brush mark at each tip.'
jump: 'How to mirror a stroke'
section: 'Fold it'
summary: 'Imagine folding the canvas down the middle. Every point along your stroke has a partner the same distance from the fold. Both points sit at the same height.'
inset:
  label: 'Try a straight line'
  text: 'On a canvas 400 pixels wide, a stroke 50 pixels from the left edge gets a twin at x = 350. Draw at x = 200 and the strokes overlap.'
next:
  - label: 'Draw an eye that follows you'
    href: '/creative-coding/first-sketch/'
  - label: 'Turn a sketch into badge art'
    href: '/badges/sketch-to-svg/'
---

### Keep the ink on the page

Open the [p5.js editor](https://editor.p5js.org/) and move the background line from `draw()` into `setup()`, just below `createCanvas(400, 400)`. Add `stroke('indigo')` and `strokeWeight(6)` on separate lines. Now the paper gets painted gray only once.

### Connect each pair of points

Inside the empty `draw()`, write `if (!mouseIsPressed) return`. On the next line put `line(pmouseX, pmouseY, mouseX, mouseY)`. The first two numbers give the [previous mouse position](https://p5js.org/reference/p5/pmouseX/). Joining it to the current one keeps a quick stroke continuous.

### Reflect both ends

Add `line(width - pmouseX, pmouseY, width - mouseX, mouseY)` just below the first line inside `draw()`. Press Play and drag from the middle out to the left and back. At [Hack Night](/hack-night/first-visit/), hand the mouse to someone else and let them fill in the wings. Restart the sketch for a fresh page.
