---
question: 'What can I make for my first p5.js sketch at Purdue?'
title: 'Your first p5.js sketch at Purdue | Purdue Hackers'
description: 'Draw an eye in the p5.js Web Editor and make it follow your mouse. Try this first creative coding project with Purdue Hackers at Hack Night.'
heading:
  - 'Your first'
  - 'p5.js sketch'
lead: 'Give your screen an eye that watches you move the mouse. Bring a laptop to Purdue Hackers on Friday and build your first p5.js sketch right in your browser.'
action:
  label: 'Open the p5.js editor'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/first-sketch.webp'
alt: 'A bright yellow eye on a gray CRT monitor looks up toward a white pixel cursor.'
jump: 'Make the eye follow you'
section: 'One eye'
summary: 'We’ll draw two circles. The big white one stays put. The small black one moves a quarter as far as your mouse, so the pupil stays inside the eye as you explore the canvas.'
inset:
  label: 'Try the corners'
  text: 'Move from the top left to the bottom right. The pupil’s center should travel from (150, 150) to (250, 250).'
next:
  - label: 'Make a brush that mirrors your mouse'
    href: '/creative-coding/mouse-brush/'
  - label: 'Turn your initial into pixel art'
    href: '/creative-coding/pixel-mosaic/'
---

### Find the center

In the [p5.js Web Editor](https://editor.p5js.org/), open `sketch.js` and press Play. Keep the 400 by 400 canvas in `setup()`. Count 200 pixels from the left and 200 from the top to find the middle.

### Draw the white of the eye

Inside `draw()`, replace the gray background line with `background('coral')`. Add `fill(255)` and `circle(200, 200, 260)` on separate lines below it. Press Play again. The last number gives the [circle](https://p5js.org/reference/p5/circle/) its diameter.

### Give it a pupil

Still inside `draw()`, add four more lines in order. Use `const x = 150 + mouseX / 4`, `const y = 150 + mouseY / 4`, `fill(0)` and `circle(x, y, 80)`. Press Play and move over the eye. For a little glint, finish with `fill(255)` and `circle(x - 12, y - 12, 14)`.
