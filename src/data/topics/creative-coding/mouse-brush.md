---
question: 'How can I make a drawing brush that mirrors my mouse in p5.js?'
title: 'Build a mirror brush in p5.js | Purdue Hackers'
description: 'Draw both wings of a butterfly with one mouse stroke. Make a mirror brush in p5.js that keeps your marks between frames and draws only while you drag.'
heading:
  - 'A mirror brush'
  - 'in p5.js'
lead: 'Draw both wings of a butterfly with a single stroke. For each point you draw, subtract its x coordinate from the canvas width to put a matching point on the other side.'
action:
  label: 'Open the p5.js Web Editor'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/mouse-brush.webp'
alt: 'Yellow and white butterfly wings mirror each other across a dashed vertical line, with a brush mark at each tip.'
jump: 'How to mirror a stroke'
section: 'Fold it'
summary: 'Drag from the middle of the canvas out to the left and curl back to where you started. You should get a pair of indigo wings. Let go and move the mouse. The ink stays put.'
inset:
  label: 'Try a straight line'
  text: 'On a canvas 400 pixels wide, a stroke 50 pixels from the left edge gets a twin at x = 350. Draw at x = 200 and the strokes overlap.'
next:
  - label: 'Draw an eye that follows you'
    href: '/creative-coding/first-sketch/'
  - label: 'Turn a sketch into badge art'
    href: '/badges/sketch-to-svg/'
---

### Make the brush

In the [p5.js Web Editor](https://editor.p5js.org/), replace the contents of `sketch.js` with this code and press Play.

```javascript
function setup() {
  createCanvas(400, 400);
  background(220);
  stroke('indigo');
  strokeWeight(6);
}

function draw() {
  if (!mouseIsPressed) return;
  line(pmouseX, pmouseY, mouseX, mouseY);
  line(width - pmouseX, pmouseY, width - mouseX, mouseY);
}
```

### Mirror both ends

The first line connects your [previous mouse position](https://p5js.org/reference/p5/pmouseX/) to your current one. The second flips both ends across the middle, keeping each end at the same height. Try a fast diagonal stroke. You should see two solid lines that slope in opposite directions.

### Fill in the wings

The gray paper goes down once in `setup()`. Move `background(220)` to the top of `draw()` and press Play to see what happens when you paint over your work every frame.

Move it back and restart for a fresh page. At [Hack Night](/hack-night/first-visit/), draw the outline and hand the mouse to someone else to fill in the wings.
