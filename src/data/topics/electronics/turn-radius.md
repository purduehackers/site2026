---
question: 'How far does each wheel of a differential-drive robot travel in a 90 degree turn?'
title: 'Calculate wheel travel in a 90° turn | Purdue Hackers'
description: 'Draw a differential-drive robot’s left turn on paper. Use the track width and turn radius to calculate both wheel paths and compare their lengths.'
heading:
  - 'Two wheels'
  - 'one turn'
lead: 'For a left turn with both wheels rolling forward, subtract half the track width from the center radius for the left wheel. Add it for the right wheel. Multiply each radius by π/2 for a quarter turn.'
action:
  label: 'Compare the two distances'
  href: '#example'
photo: '../../../assets/topics/art/electronics/turn-radius.webp'
alt: 'A two-wheel robot following concentric quarter-circle tracks around a common turning center.'
jump: 'Draw a left turn to scale'
section: 'Inside lane'
summary: 'Measure the track width between the centers of the two drive wheels. The point halfway between them traces the center path. We’ll give it a 30 cm radius and put the wheels 20 cm apart.'
inset:
  label: 'Around the corner'
  text: 'The left wheel follows a 20 cm radius and travels 10π cm, about 31.4 cm. The right wheel follows a 40 cm radius and travels 20π cm, about 62.8 cm.'
next:
  - label: 'Convert wheel counts to meters'
    href: '/electronics/wheel-distance/'
  - label: 'Find the center of a line of tape'
    href: '/electronics/line-position/'
---

### Sketch the tire tracks

On graph paper, let one square stand for 5 cm. Pick the center of the turn. Draw three quarter circles around that dot with radii of four, six and eight squares. Use a dashed line for the middle arc.

### Which wheel moves faster?

Both wheels finish the corner together. With no slipping, the outside wheel covers twice as much ground in the same time. For a right turn of the same size, swap the two distances.

### Make the corner wider

Try this with the person next to you at [Hack Night](https://events.purduehackers.com/events/hack-night). If the center radius grows to 50 cm, which wheel gains more distance? The new paths are 62.8 and 94.2 cm. Both gain 31.4 cm. The gap stays the same because the two radii still differ by one track width.
