---
question: 'How does the Purdue Hackers Sign control the color of each block?'
title: 'How the Purdue Hackers Sign controls five RGB blocks'
description: 'Count the 15 color channels inside the Purdue Hackers Sign and work out how many you’d need to dim each section of your own RGB sign.'
heading:
  - 'Sign colors'
  - 'in RGB'
lead: 'Each of the five blocks on the original Purdue Hackers Sign has its own red, green and blue controls. That gives us 15 channels to display the three colors of Lightning Time.'
action:
  label: 'See inside the Sign'
  href: 'https://blog.purduehackers.com/posts/sign'
photo: '../../../assets/topics/art/tools/sign-colors.webp'
alt: 'The magenta cover on the top block of the five-block Sign lifts away to reveal an RGB light strip.'
jump: 'Count your color channels'
section: 'Draw a row'
summary: 'Draw five rows with three columns labeled R, G and B. Give each block a row and each channel a number from 0 to 255.'
inset:
  label: 'Try two colors'
  text: 'Set the top block to (255, 0, 255) for magenta and the bottom left to (0, 255, 255) for cyan. Blue stays at full brightness in both.'
next:
  - label: 'Design a Lightning Time palette'
    href: '/lightning-time/color-palette/'
  - label: 'Total LED counts from a spreadsheet'
    href: '/software/csv-totals/'
---

### Fade magenta to blue

Turn the red in your top row down to 0 and you’re left with pure blue. Our Sign dims each color by switching it on and off quickly. The less time red spends on in each cycle, the dimmer it looks. That’s pulse width modulation, or PWM.

### Find the matching blocks

Look for `set_colors` in [our firmware](https://github.com/purduehackers/sign-firmware/blob/main/src/main.rs). The bottom left gets the bolt color. The top and center share the zap color. The right and bottom right share the spark color. Try filling in all five rows with just those three colors.

### Count the channels for your own sign

The ESP32-S3 we tried didn’t have enough PWM channels. For a desk sign with a moon and four stars, you could give all four stars the same three controls and the moon its own three. That’s six channels. To dim each star separately, you’re back to 15.
