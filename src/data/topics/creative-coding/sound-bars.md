---
question: 'How do I animate sound level bars with falling peaks in p5.js?'
title: 'Animate sound bars with falling peaks | Purdue Hackers'
description: 'Build a silent p5.js level meter from twelve sample values. Let eight bars follow the samples and race two sets of falling peak markers.'
heading:
  - 'Falling'
  - 'peaks'
lead: 'Draw a bar for the current sound level and a gold mark for its last big jump. Let the bar fall immediately. Give the mark one step per frame to catch up.'
action:
  label: 'Get the meter code'
  href: '#code'
photo: '../../../assets/topics/art/creative-coding/sound-bars.webp'
alt: 'Yellow peak markers hover at different heights over a row of segmented amplitude bars.'
jump: 'How to slow down the peaks'
section: 'One step'
summary: 'Try a silent meter for a Purdue Hackers demo. Twelve numbers stand in for the loudness of a sound over time. Our tallest bar lasts a single frame, so watch what happens to the gold mark above it.'
inset:
  label: 'Watch the first bar'
  text: 'The first three samples are 10, 2 and 0. The gold mark visits 10, 9 and 8. By the third frame it’s hanging eight steps above an empty column.'
next:
  - label: 'Animate a seamless orbit'
    href: '/creative-coding/looping-animation/'
  - label: 'Plot live sensor readings'
    href: '/electronics/serial-plotter/'
---

### Send a pulse across the screen

Open the [p5.js Web Editor](https://editor.p5js.org/) and replace `sketch.js` with this sketch. Press Play. Look for a ten-block tower moving from left to right. Each bar reads the same list one frame behind its neighbor.

```javascript
const samples = [10, 2, 0, 0, 0, 0, 3, 1, 0, 7, 3, 2]
const peaks = Array(8).fill(0)

function setup() {
  createCanvas(340, 230)
  noStroke()
  frameRate(6)
}

function draw() {
  background(22)
  const n = samples.length
  peaks.forEach((old, i) => {
    const level = samples[(frameCount - 1 - i + n) % n]
    const peak = max(level, old - 1)
    peaks[i] = peak

    const x = 15 + 40 * i
    fill('ivory')
    for (let j = 1; j <= level; j++) {
      rect(x, 210 - 18 * j, 30, 15)
    }
    fill('gold')
    if (peak > 0) rect(x, 204 - 18 * peak, 30, 4)
  })
}
```

### Catch the next jump

Each frame we subtract one from the previous peak. [`max()`](https://p5js.org/reference/p5/max/) picks the larger of that result and the new level. When the bar jumps from zero to seven, the mark can go straight up with it. Try ten zeros after the first sample to bring the mark all the way back down.

### Race two peaks

Change `old - 1` to `old - 3`. The marks fall three times as fast while the bars keep their pace. To watch both versions side by side, use `old - (i % 2 ? 3 : 1)`. Every other column now loses three steps per frame.
