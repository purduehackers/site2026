---
question: 'How can I tell which way a rotary encoder turned from its A and B signals?'
title: 'Read a rotary encoder’s direction from A and B | Purdue Hackers'
description: 'Use ten pairs of readings from a rotary encoder to count a turn and its reversal. Spot a missed change and check how many counts make one click.'
heading:
  - 'Read a'
  - 'rotary dial'
lead: 'Read A and B together. A quadrature encoder cycles through four pairs of bits as you turn the knob. Reverse the turn and the same pairs go by in reverse order.'
action:
  label: 'Follow ten readings'
  href: '#code'
photo: '../../../assets/topics/art/electronics/encoder.webp'
alt: 'A knurled rotary dial above two square waves offset by a quarter cycle.'
jump: 'Count forward and back'
section: 'One click'
summary: 'Copy the first two items from the Purdue Hackers Bar menu onto paper. Start on Sprite and turn the knob one click toward Root Beer. How many times did A or B change?'
inset:
  label: 'Pick a direction'
  text: 'If turning clockwise gives you 00 → 01 → 11 → 10 → 00, count each arrow as +1. Going from 00 straight back to 10 counts as −1.'
next:
  - label: 'See the Hack Night menu shuffle'
    href: '/tools/hacker-bar/'
  - label: 'Print a knob for a D shaft'
    href: '/3d-printing/replacement-knob/'
---

### Keep the last pair

Call the white trace A and the yellow one B. Write A first. Find the last pair on your four-state loop. Add one for the next pair, subtract one for the previous pair and keep the count steady when neither bit changes.

### Find the turn

Read the columns as AB, change and running count. The repeated `00` adds nothing. The jump to `10` tells you the dial turned back.

```text
00    0    0
01   +1    1
11   +1    2
10   +1    3
00   +1    4
00    0    4
10   -1    3
11   -1    2
01   -1    1
00   -1    0
```

### Match the menu to the clicks

Count a few clicks on your dial. If you get four changes per click, point to Root Beer at 4 and back to Sprite at 0 on your copy of [the menu](https://github.com/purduehackers/drinks/blob/main/app/page.tsx). If both bits change at once, as in `00` to `11`, either direction fits. Flag the gap and [capture changes faster](https://www.pjrc.com/teensy/td_libs_Encoder.html).
