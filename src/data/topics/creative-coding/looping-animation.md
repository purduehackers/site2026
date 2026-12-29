---
question: 'How do I make a seamless looping GIF with p5.js?'
title: 'Make a seamless looping GIF in p5.js | Purdue Hackers'
description: 'Animate a moon around a planet in 80 frames. Learn where to end the orbit, save one loop as a GIF and show it at Purdue Hackers Checkpoints.'
heading:
  - 'Loop a GIF'
  - 'in p5.js'
lead: 'Draw a moon in 80 positions around a planet and save the orbit as a GIF. End one step shy of a full turn so the moon keeps moving when the loop starts over.'
action:
  label: 'Open the p5.js Web Editor'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/looping-animation.webp'
alt: 'A white moon leaves a trail along a circular orbit with 80 tick marks around a yellow striped planet.'
jump: 'Where to end the orbit'
section: 'One orbit'
summary: 'At 20 frames a second, a four-second trip takes 80 frames. In the preview, the moon starts at three o’clock and moves clockwise. One second in, it should be at six o’clock.'
inset:
  label: 'Check the seam'
  text: 'Each step covers 4.5 degrees. The last position is 355.5 degrees. The next step takes you right back to the start.'
next:
  - label: 'Arrange moons on a poster'
    href: '/creative-coding/generative-poster/'
  - label: 'Draw a field of wind vanes'
    href: '/creative-coding/flow-field/'
---

### Put the moon in orbit

In the [p5.js Web Editor](https://editor.p5js.org/), replace the contents of `sketch.js` with this code. Press Play to start the orbit.

```javascript
const steps = 80;

function setup() {
  createCanvas(400, 400);
  frameRate(20);
  noStroke();
}

function draw() {
  background(15);
  translate(200, 200);
  fill('coral');
  circle(0, 0, 100);

  const i = (frameCount - 1) % steps;
  rotate(TWO_PI * i / steps);
  fill(255);
  circle(130, 0, 26);
}

function mousePressed() {
  noLoop();
  requestAnimationFrame(() =>
    saveGif('orbit', steps, { units: 'frames' })
  );
}
```

### Skip the extra frame

Watch the white moon pass three o’clock. The `%` operator gives you the remainder after division, so `i` counts from 0 to 79 and goes straight back to 0. If you drew position 80 too, you’d see the moon in the same spot twice in a row. That’s the little hitch you’re trying to avoid.

### Save one trip

Click the canvas once. The preview pauses so the browser can finish the current frame before [`saveGif()`](https://p5js.org/reference/p5/saveGif/) takes over. Open `orbit.gif`. The moon can start anywhere on the circle. Watch for an even pace all the way around.

For a slower orbit, change `frameRate(20)` to `frameRate(10)`, press Play and save again. You’ll have the same 80 frames and an eight-second loop to show at [Checkpoints](/hack-night/checkpoints/).
