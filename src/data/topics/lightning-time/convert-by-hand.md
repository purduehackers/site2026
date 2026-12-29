---
question: 'How do I convert a regular time to Lightning Time by hand?'
title: 'Convert clock time to Lightning Time | Purdue Hackers'
description: 'Turn 8pm at Purdue into Lightning Time with a little division. Work out each hexadecimal digit and check the result with our converter.'
heading:
  - 'Convert to'
  - 'Lightning Time'
lead: 'Count the full 90-minute blocks since midnight, then multiply the leftover fraction by 16 for each new digit. At 8pm, when Hack Night starts, you get d~5~5|5.'
action:
  label: 'Try our time converter'
  href: 'https://blog.purduehackers.com/posts/lightning-time#colors'
photo: '../../../assets/topics/art/lightning-time/convert-by-hand.webp'
alt: 'A calculator and notebook show 8pm one third of the way from 7:30 to 9pm, or d~5~5|5 in Lightning Time.'
jump: 'Where do all the fives come from?'
section: 'Whole bolts'
summary: 'At 8pm, 20 hours have passed. That’s 1,200 minutes. Divide by 90 and you get 13 whole bolts with 30 minutes left over. In hexadecimal, 13 is d.'
inset:
  label: 'Try the other direction'
  text: 'Start with d~8~0. Thirteen bolts take you to 7:30pm. Eight of the 16 zaps in a bolt add 45 minutes, so it’s 8:15pm.'
next:
  - label: 'Read the digits on the clock'
    href: '/lightning-time/read-the-clock/'
  - label: 'Mark a moment on your poster'
    href: '/lightning-time/day-poster/'
---

### Find the zap

Those 30 minutes are a third of a bolt. Each bolt contains 16 zaps, so multiply one third by 16. You get five whole zaps and a third of a zap. Write down the five. You’re at `d~5` so far.

### Keep the fraction

Multiply the leftover third by 16 again. That gives you five sparks and a third of a spark. Do it once more for charges and you have `d~5~5|5`. You could keep writing fives forever.

### Check the last second

Scroll past the color samples to [our converters](https://blog.purduehackers.com/posts/lightning-time#colors). Enter 8:00:00 PM in **Convert to Lightning Time**, then paste `d~5~5|5` into **Convert from Lightning Time**. You’ll see 7:59:59 PM. Those four digits mark the start of a charge about 0.44 seconds before [Hack Night](/hack-night/first-visit/).
