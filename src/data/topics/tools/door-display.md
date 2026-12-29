---
question: 'How do I fit a square touchscreen layout on a wider display in Figma?'
title: 'Fit a square interface on a wider screen | Purdue Hackers'
description: 'Use the Hack Night door display as a design exercise. Center an icon on a wider screen, give text space to wrap and check the longest message.'
heading:
  - 'Fit a wider'
  - 'display'
lead: 'In Figma, keep the icon the same size, center it in the wider frame and let the message wrap. Try it with a mockup of our Hack Night door display.'
action:
  label: 'See the door display'
  href: 'https://blog.purduehackers.com/posts/door-opener-2'
photo: '../../../assets/topics/art/tools/door-display.webp'
alt: 'Alignment guides center a round bell on the wide door display, with a suction cup at each corner.'
jump: 'Try two screen shapes'
section: 'Keep it round'
summary: 'When we switched to a rectangular screen on our door opener, parts of the interface slid off the edge. Start with a square frame and a circle for the bell.'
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

Center the circle in the square frame. In **Position**, open **Constraints** and set the horizontal constraint to **Center**. Change the frame’s width to 320. You should have 136 pixels on each side of the bell.

### Give the message its own box

We tested [our door display](https://blog.purduehackers.com/posts/door-opener-2) with a message long enough to overflow the dialog. Move the bell up to make room. Below it, add a text layer that says “Ready”. Set its width to 208 pixels and let its height grow as the text wraps.

### Check the bottom edge

Put a Done button below the message. Select both layers and press **Shift A** for [auto layout](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma). Choose vertical. Center the new frame under the bell and give it the same **Center** constraint. Switch back to the square screen and replace “Ready” with “Your drawing is ready to preview on the big screen.” Check that Done moves down and stays on screen.
