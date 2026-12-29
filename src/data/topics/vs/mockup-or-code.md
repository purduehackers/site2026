---
question: 'Should I make a clickable Figma mockup or code a working prototype?'
title: 'Figma mockup or working code for a prototype? | Purdue Hackers'
description: 'Try a speedcubing timer at Hack Night. Test whether Reset makes sense in Figma, then use a browser to time a solve with the space bar.'
heading:
  - 'Figma mockup'
  - 'vs. code'
lead: 'Use Figma to test what a friend thinks the Reset button on your cube timer does. Write code to see how it feels to start a solve by letting go of Space.'
action:
  label: 'Try the cube timer example'
  href: '#example'
photo: '../../../assets/topics/art/vs/mockup-or-code.webp'
alt: 'A scrambled three-by-three puzzle cube with its top layer turning along a curved yellow arrow.'
jump: 'What has to work for real?'
section: 'A cube timer'
summary: 'At Hack Night, hand a friend a scrambled cube and ask them to start another solve. Watch where they look before they touch the timer.'
inset:
  label: 'Set up two results'
  text: 'Put 19.06 seconds on the clock and 18.42 beside Best. Before your friend clicks Reset, ask them to point to the number they expect to keep.'
next:
  - label: 'Make the buttons work in Figma'
    href: '/design/figma-prototype/'
  - label: 'Test a timed press in Scratch'
    href: '/games/one-button-game/'
---

### Make Reset clickable

In a [Figma prototype](https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma), connect Reset to a frame showing zero on the timer and 18.42 beside Best. If your friend hesitates to click it, try calling the button “Next solve” and [test the wording](/founders/feedback/).

### Write just the stopwatch

Hold Space, then release it to start. Save [performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) on that `keyup` event. Stop on the next `keydown` for Space. Subtract the start reading from the stop reading and divide by 1,000. Readings of 5,000 and 24,060 milliseconds should give you 19.06 seconds.

### Run two solves in a row

Lift your hand after stopping the timer. The clock should stay at 19.06 in that example. If it starts again, your code counted the last `keyup` as a new start. Ignore Space until you click “Next solve”, then try again.
