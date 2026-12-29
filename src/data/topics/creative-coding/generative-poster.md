---
question: 'How do I make a generative poster in p5.js and save a design I like?'
title: 'Make a generative poster in p5.js | Purdue Hackers'
description: 'Design a midnight poster for Hack Night at Purdue. Use a random seed to bring back a favorite layout and click the finished poster to save a PNG.'
heading:
  - 'Generative'
  - 'posters'
lead: 'Make a poster for Checkpoints, our midnight demos at Hack Night. Give p5.js a seed to scatter 48 gold moons, then click the poster to save a PNG with that seed in the filename.'
action:
  label: 'Open the p5.js Web Editor'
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

### Scatter 48 moons

Open the [p5.js Web Editor](https://editor.p5js.org/), replace everything in `sketch.js` with this code and press Play. You should see MIDNIGHT above a jumble of gold moons.

```javascript
const seed = 7;

function setup() {
  createCanvas(400, 600);
  background('navy');
  noStroke();
  fill('gold');
  textSize(48);
  text('MIDNIGHT', 20, 62);

  randomSeed(seed);
  for (let i = 0; i < 48; i++) {
    const x = random(10, 390);
    const y = random(130, 590);
    circle(x, y, random(12, 80));
  }
}

function mousePressed() {
  saveCanvas('midnight-' + seed + '.png');
}
```

### Leave room for the title

A few moons can spill off the edges of the poster. None can touch the title. The highest a moon’s center can go is 130 pixels from the top. Even the biggest moon has a radius of just 40 pixels, so the top 90 pixels are yours.

### Get a layout back

Click the poster to save `midnight-7.png`. Change the [seed](https://p5js.org/reference/p5/randomSeed/) to `8` and press Play. The moons move and the title stays put. Set it back to `7` and run it again to get your first sky back.

At [Hack Night](https://events.purduehackers.com/events/hack-night), put both versions side by side. Ask someone at the next table which one they noticed first.
