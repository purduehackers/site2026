---
question: 'What can I make for my first p5.js sketch?'
title: 'Your first p5.js sketch | Purdue Hackers'
description: 'Draw an eye in the p5.js Web Editor and make it follow your mouse. Run the complete sketch, then change the size of the pupil.'
heading:
  - 'Your first'
  - 'p5.js sketch'
lead: 'Give your screen an eye that watches you move the mouse. Draw a white circle in the middle of the canvas and move a black pupil inside it.'
action:
  label: 'Open the p5.js Web Editor'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/first-sketch.webp'
alt: 'A bright yellow eye on a gray CRT monitor looks up toward a white pixel cursor.'
jump: 'Make the eye follow you'
section: 'One eye'
summary: 'Move your mouse 100 pixels to the right across the canvas and the pupil moves 25. That little bit of math keeps the pupil inside the eye, even when you point at a corner.'
inset:
  label: 'Try the corners'
  text: 'Move from the top left to the bottom right. The pupil’s center should travel from (150, 150) to (250, 250).'
next:
  - label: 'Make a brush that mirrors your mouse'
    href: '/creative-coding/mouse-brush/'
  - label: 'Turn your initial into pixel art'
    href: '/creative-coding/pixel-mosaic/'
---

### Run your first sketch

Open the [p5.js Web Editor](https://editor.p5js.org/). Replace everything in `sketch.js` with this code and press Play.

```javascript
function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background('coral');
  fill(255);
  circle(200, 200, 260);

  const x = 150 + constrain(mouseX, 0, width) / 4;
  const y = 150 + constrain(mouseY, 0, height) / 4;
  fill(0);
  circle(x, y, 80);
  fill(255);
  circle(x - 12, y - 12, 14);
}
```

### Look the eye in the eye

Point at the middle of the coral square. The pupil should sit right under your cursor, with a little white glint at the top left.

`setup()` makes the canvas once. Each time `draw()` runs, it paints over the old eye and draws a new one using your latest mouse position. The glint moves with the pupil because both use the same `x` and `y`.

### Give it a scare

The last number in `circle(x, y, 80)` is the [circle’s diameter](https://p5js.org/reference/p5/circle/). Cut it to `40` and change both offsets in the last line from `12` to `6` to keep the glint inside. Press Play to see the pupil shrink to half its width.
