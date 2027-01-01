---
question: 'How do I check which points a two-link robot arm can reach?'
title: 'Map the reach of a two-link robot arm | Purdue Hackers'
description: 'Sketch two circles to see where a robot arm can put a pen. Find out why the pen can reach both ends of a stroke and still miss the middle.'
heading:
  - 'Robot arm'
  - 'reach'
lead: 'Draw two circles around the shoulder. Add the arm lengths for the outer radius and subtract the shorter from the longer for the inner one. The tip can reach the ring between them.'
action:
  label: 'See both reach limits'
  href: '#example'
photo: '../../../assets/topics/art/electronics/arm-reach.webp'
alt: 'A jointed arm inside its ring-shaped workspace, with the folded and extended limits traced in white.'
jump: 'Can the pen draw the whole line?'
section: 'Pen plotter'
summary: 'We’re drawing a name tag for Purdue Hackers’ Hack Night. Our arm moves in a flat plane and both joints can turn freely. Measure from shoulder to elbow, then from elbow to pen tip.'
inset:
  label: 'Folded and straight'
  text: 'With a 12 cm upper arm and an 8 cm forearm, the pen gets as close as 4 cm to the shoulder and as far away as 20 cm. Shade that ring.'
next:
  - label: 'Test a revolute joint in Fusion'
    href: '/cad/fusion-joints/'
  - label: 'Plan the travel of a servo linkage'
    href: '/hardware/servo-linkage/'
---

### Underline your name

Put a dot 6 cm to the left of the shoulder and another 6 cm to its right. Both dots land in the ring. Draw a straight line between them and you’ll cross the hole in the middle. The pen can’t follow you there.

### Move the paper

Shift the whole underline up 5 cm. Its midpoint now clears the inner circle by a centimeter. Both ends sit about 7.8 cm from the shoulder, well inside the outer circle. Try placing each letter in the shaded area too.

### Find the elbow

Draw a 12 cm circle around the shoulder and an 8 cm circle around the new midpoint. Either intersection works as an elbow position on paper. Check your actual joint limits and look for collisions before choosing one.
