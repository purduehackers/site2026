---
question: 'Should I make a clickable Figma mockup or code a working prototype for Hack Night at Purdue?'
title: 'Figma mockup or working code for a prototype? | Purdue Hackers'
description: 'Choose what to prototype first at Purdue Hack Night. Try a speedcubing timer’s controls in Figma and test the feel of starting a solve in your browser.'
heading:
  - 'Figma mockup'
  - 'vs. code'
lead: 'Use Figma when you’re deciding where a control belongs. Write a little code when you need to feel what happens between pressing a key and letting go.'
action:
  label: 'Try it at Hack Night'
  href: '/hack-night/first-visit/'
photo: '../../../assets/topics/art/vs/mockup-or-code.webp'
alt: 'A scrambled three-by-three puzzle cube with its top layer turning along a curved yellow arrow.'
jump: 'What has to work for real?'
section: 'A cube timer'
summary: 'Bring a scrambled cube to Purdue Hack Night. Imagine you set a personal best two solves ago and you’re about to reset the clock. Do you trust the timer to keep your record?'
inset:
  label: 'Set up two results'
  text: 'Your best time is 18.42 seconds. You just finished in 19.06. Which number will be there when you press Reset? Point to it before you try.'
next:
  - label: 'Make the buttons work in Figma'
    href: '/design/figma-prototype/'
  - label: 'Test a timed press in Scratch'
    href: '/games/one-button-game/'
---

### Make Reset clickable

In a [Figma prototype](https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma), connect Reset to a frame showing zero on the timer and 18.42 beside Best. If your friend hesitates to click it, try calling the button “Next solve” and [test the wording](/founders/feedback/).

### Write just the stopwatch

To see how the start feels with a cube in front of you, try a page with just the timer. Have your script save [performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) on the space bar’s `keyup` event. On the next `keydown` for that key, subtract that start time from the new reading. Divide by 1,000 for seconds.

### Run two solves in a row

Keep the clock stopped when you release the key after a finish. Wait for a click on “Next solve” before listening for another start. If your second attempt starts while you’re still scrambling the cube, you’ve found a reason to keep working in code.
