---
question: 'How do I stop a dot from drifting in a micro:bit tilt game?'
title: 'Make a tilt game on a micro:bit | Purdue Hackers'
description: 'Use a dead zone to stop a dot from drifting on a micro:bit. Build a docking game in MakeCode and tune the delay between moves.'
heading:
  - 'Tilt to'
  - 'steer'
lead: 'In MakeCode, ignore small tilts so the dot stays still when your hands wobble. Try a dead zone from -150 to 150 milli-g and steer the dot under a beacon.'
action:
  label: 'Open Microsoft MakeCode'
  href: 'https://makecode.microbit.org/'
photo: '../../../assets/topics/art/games/tilt-controls.webp'
alt: 'A tilted micro:bit with two yellow LEDs lit one column apart.'
jump: 'Keep the dot still'
section: 'Steady hands'
summary: 'The goal is to line up two lights for a full second. Put the beacon one column to the right of center. Tilt too far and you’ll fly right past it.'
inset:
  label: 'Try three readings'
  text: 'Starting in column 2, a reading of 32 leaves you in 2. A reading of 220 moves you to 3. A reading of -70 keeps you there, right under the beacon.'
next:
  - label: 'Try landing on the moon'
    href: '/tools/lunar-lander/'
  - label: 'Show your sensor readings live'
    href: '/demos/sensor/'
---

### Light up the dock

In **on start**, set a variable called Column to 2. [Plot](https://makecode.microbit.org/reference/led/plot) the beacon at (3, 1) and your dot at (Column, 3). The display counts columns from 0 on the left to 4 on the right.

### Read one tilt at a time

In **forever**, save the [x acceleration](https://makecode.microbit.org/reference/input/acceleration) in a variable called x. Unplot your dot. If x exceeds 150 and Column is below 4, add one to Column. If x drops below -150 and Column is above 0, subtract one. Plot the dot again at (Column, 3) and pause 150 milliseconds.

### Pass the board across the table

Try the MakeCode simulator or give a friend the board at [Hack Night](/hack-night/first-visit/). Have them dock, count to one and return to the middle. If the dot drifts while they hold still, widen the dead zone to -200 through 200. If they keep sailing past the beacon, try a 250-millisecond pause.
