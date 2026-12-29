---
question: 'How do I make a seamless looping GIF with p5.js?'
title: 'Make a seamless looping GIF in p5.js | Purdue Hackers'
description: 'Animate a moon around a planet in 80 frames. Learn where to end the orbit, save one loop as a GIF and show it at Purdue Hackers Checkpoints.'
heading:
  - 'Loop a GIF'
  - 'in p5.js'
lead: 'Draw a moon in 80 positions around a planet and save the orbit as a GIF. End one step shy of a full turn so the moon keeps moving when the loop starts over.'
action:
  label: 'Animate in p5.js'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/looping-animation.webp'
alt: 'A white moon leaves a trail along a circular orbit with 80 tick marks around a yellow striped planet.'
jump: 'Where to end the orbit'
section: 'One orbit'
summary: 'At 20 frames a second, a four-second trip takes 80 frames. We’ll use the frame number to set the moon’s angle, so you can predict where it’ll be at any point in the trip.'
inset:
  label: 'Check the seam'
  text: 'Each step covers 4.5 degrees. The last position is 355.5 degrees. The next step takes you right back to the start.'
next:
  - label: 'Arrange moons on a poster'
    href: '/creative-coding/generative-poster/'
  - label: 'Draw a field of wind vanes'
    href: '/creative-coding/flow-field/'
---

### Put a planet in the middle

In the [p5.js editor](https://editor.p5js.org/), add `frameRate(20)` below the 400 by 400 canvas in `setup()`. Replace the contents of `draw()` with four lines. Use `background(15)`, `translate(200, 200)`, `fill('coral')` and `circle(0, 0, 100)`. The planet now sits at the center of rotation.

### Move the moon

Continue inside `draw()` with `const i = (frameCount - 1) % 80`. The remainder counts from 0 through 79 and starts over. On separate lines add `rotate(TWO_PI * i / 80)`, `fill(255)` and `circle(130, 0, 26)`. Press Play. The moon should travel clockwise.

### Save one trip

After the closing brace of `draw()`, add `function mousePressed() { saveGif('orbit', 4) }`. Restart the sketch and click the canvas once. Open the [saved GIF](https://p5js.org/reference/p5/saveGif/) and watch the moon pass the three o’clock position a few times before you show us at [Purdue Hackers Checkpoints](/hack-night/checkpoints/).
