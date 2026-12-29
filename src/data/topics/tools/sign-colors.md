---
question: 'How does the Purdue Hackers Sign give each block a different color?'
title: 'How the Purdue Hackers Sign mixes five colors'
description: 'Count the 15 color channels inside the Purdue Hackers Sign and work out how many you’d need to dim each section of your own RGB sign.'
heading:
  - 'Sign colors'
  - 'in RGB'
lead: 'The original Purdue Hackers Sign shows Lightning Time in color. Each of its five blocks has separate red, green and blue controls. That’s 15 channels in all.'
action:
  label: 'See inside the Sign'
  href: 'https://blog.purduehackers.com/posts/sign'
photo: '../../../assets/topics/art/tools/sign-colors.webp'
alt: 'The magenta cover on the top block of the five-block Sign lifts away to reveal an RGB light strip.'
jump: 'Count your color channels'
section: 'Draw a row'
summary: 'Grab a sheet of paper and label three columns R, G and B. Give each block a row. Now you can describe a whole lighting pattern with numbers from 0 to 255.'
inset:
  label: 'Try two colors'
  text: 'Give one block (255, 0, 255) for magenta and another (0, 255, 255) for cyan. Blue stays at full brightness in both.'
next:
  - label: 'Design a Lightning Time palette'
    href: '/lightning-time/color-palette/'
  - label: 'Total LED counts from a spreadsheet'
    href: '/software/csv-totals/'
---

### How does a block dim?

Our Sign uses pulse width modulation, or PWM. Each color switches on and off quickly. The longer red stays on during each cycle, the more red you see in the mix. Dim the red in your magenta block and watch it turn blue.

### Why count channels first?

One controller we tried ran out of PWM channels. You can see the [15 channels in our firmware](https://github.com/purduehackers/sign-firmware/blob/main/src/main.rs) by searching for `let leds`. Each group of three takes care of one block.

### Which pieces move together?

Sketch a sign for your desk with a moon and four stars. Want all four stars to fade together? Using our approach, that’s three channels for the stars and three for the moon. To dim each star separately, you’re back to 15.
