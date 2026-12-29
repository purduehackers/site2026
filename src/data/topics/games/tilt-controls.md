---
question: 'How do I make responsive tilt controls for a micro:bit game at Purdue?'
title: 'Make a tilt game on a micro:bit | Purdue Hackers'
description: 'Steer a dot across a micro:bit display in MakeCode. Set a dead zone, tune how fast the dot moves and try a precision landing at Purdue Hack Night.'
heading:
  - 'Tilt to'
  - 'steer'
lead: 'Turn a micro:bit into a tiny docking game. Tilt the board to slide a light under a beacon, then level your hands. Can you stay docked for a full second?'
action:
  label: 'Open Microsoft MakeCode'
  href: 'https://makecode.microbit.org/'
photo: '../../../assets/topics/art/games/tilt-controls.webp'
alt: 'A tilted micro:bit with two yellow LEDs lit one column apart.'
jump: 'Keep the dot still'
section: 'Steady hands'
summary: 'Does the dot wander when you hold the board flat? Pick a range of readings near zero that counts as level. We call this the dead zone. Inside that range, your dot stays put even if your hands move a little.'
inset:
  label: 'A first dead zone'
  text: 'With a cutoff of 150 milli-g, readings of 32, -70 and 141 all mean stay still. A reading of 220 moves the dot one column right.'
next:
  - label: 'Try landing on the moon'
    href: '/tools/lunar-lander/'
  - label: 'Show your sensor readings live'
    href: '/demos/sensor/'
---

### Light up the dock

In MakeCode, start a variable called Column at 2. [Plot](https://makecode.microbit.org/reference/led/plot) the beacon at (4, 1) and your dot at (Column, 3). The display counts columns from 0 on the left to 4 on the right.

### Read one tilt at a time

In a forever loop, save the [x acceleration](https://makecode.microbit.org/reference/input/acceleration) and unplot your dot. If x exceeds 150 and Column is below 4, add one to Column. If x drops below -150 and Column is above 0, subtract one. Plot the dot again and pause 150 milliseconds.

### Pass the board across the table

Try the controls in the MakeCode simulator. If you have a board, bring it to [Hack Night at Purdue](/hack-night/first-visit/) and ask a friend to dock, count to one and return to the middle. If the dot drifts while they hold still, try a cutoff of 200. If they keep sailing past the middle, lengthen the pause to 250 milliseconds.
