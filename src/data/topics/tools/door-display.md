---
question: 'How do I adapt a square touchscreen layout to a wider display like the one at Hack Night?'
title: 'Fit a square interface on a wider screen | Purdue Hackers'
description: 'Use the Hack Night door display as a design exercise. Center an icon on a wider screen, give text space to wrap and check the longest message.'
heading:
  - 'Fit a wider'
  - 'display'
lead: 'When we switched from a square to a rectangular screen on the Purdue Hackers door display, parts of the interface slid off the edge. Try resizing it in a Figma mockup.'
action:
  label: 'See the door display'
  href: 'https://blog.purduehackers.com/posts/door-opener-2'
photo: '../../../assets/topics/art/tools/door-display.webp'
alt: 'Alignment guides center a round bell on the wide door display, with a suction cup at each corner.'
jump: 'Try two screen shapes'
section: 'Keep it round'
summary: 'Draw a circle in the middle of a square frame. Duplicate the frame and widen it. If the circle turns into an oval, you’ve stretched the artwork along with the screen.'
inset:
  label: 'Practice dimensions'
  text: 'Widen a 240 × 240 frame to 320 × 240. The center moves from (120, 120) to (160, 120). A 48-pixel circle stays 48 pixels across.'
next:
  - label: 'Fit longer labels with Auto Layout'
    href: '/design/auto-layout/'
  - label: 'Fix overflow on a phone'
    href: '/web/mobile-layout/'
---

### Put the icon back in the middle

In Figma, center the icon in its frame and set its horizontal constraint to Center. Switch between the two sizes. The space on either side should match, even as the frame grows wider.

### Give the message its own box

We tested [our door display](https://blog.purduehackers.com/posts/door-opener-2) with a message long enough to overflow the dialog. Try replacing “Ready” with “Your drawing is ready to preview on the big screen.” Leave room for a second line and let the box grow if it needs a third.

### Check the bottom edge

Place a Done button below the message. Make the frame square again and see where the button lands. If the text covers it, select the message and button together. Press Shift and A for [auto layout](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma). Choose vertical so the button follows the last line.
