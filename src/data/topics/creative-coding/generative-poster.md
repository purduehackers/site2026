---
question: 'How do I make a generative poster in p5.js and save a design I like?'
title: 'Make a generative poster in p5.js | Purdue Hackers'
description: 'Design a midnight poster for Hack Night at Purdue. Use a random seed to bring back a favorite layout and click the finished poster to save a PNG.'
heading:
  - 'Generative'
  - 'posters'
lead: 'Design a poster for our midnight demos at Hack Night. Set the type yourself, let p5.js scatter a sky full of gold moons, then save the arrangement you like.'
action:
  label: 'Start a poster'
  href: 'https://editor.p5js.org/'
photo: '../../../assets/topics/art/creative-coding/generative-poster.webp'
alt: 'Two clipped MIDNIGHT posters show the same 48 circles with the yellow and charcoal inks reversed.'
jump: 'How to keep a favorite layout'
section: 'Pick a seed'
summary: 'A seed is a number you give the random number generator. Keep the same seed and the same drawing instructions, and you can bring back a layout even after trying dozens of others.'
inset:
  label: 'A color test'
  text: 'With seed 7, try gold moons on navy and navy moons on pink. The moons stay in exactly the same places while you compare colors.'
next:
  - label: 'Animate a moon in orbit'
    href: '/creative-coding/looping-animation/'
  - label: 'Add isometric poster lettering'
    href: '/tools/scribe/'
---

### Leave space for a title

In the [p5.js editor](https://editor.p5js.org/), change the canvas to `createCanvas(400, 600)`. Below it in `setup()`, put each command on its own line. Start with `background('navy')`, `noStroke()` and `fill('gold')`. Add `textSize(48)`, `text('MIDNIGHT', 20, 62)` and `randomSeed(7)`.

### Scatter 48 moons

Replace the contents of `draw()` with `circle(random(10, 390), random(130, 590), random(12, 80))` followed on a new line by `if (frameCount === 48) noLoop()`. Press Play. Even the biggest moon leaves the top 90 pixels clear for the title.

### Keep the one you love

Below both functions, add `function mousePressed() { saveCanvas('night.png') }`. Press Play again, wait for the moons to stop appearing and click the poster. Rename the PNG with its [seed](https://p5js.org/reference/p5/randomSeed/) before trying another number. At [Hack Night](https://events.purduehackers.com/events/hack-night), ask another Purdue student which of your two posters catches their eye from across the room.
