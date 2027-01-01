---
question: 'How do I find the center-to-center spacing of mounting holes for a drill template?'
title: 'Measure mounting hole spacing on paper | Purdue Hackers'
description: 'Add each hole’s radius to its edge gap. Draw three centers on paper and check the diagonal against your mounting plate at Purdue.'
heading:
  - 'Mounting'
  - 'hole spacing'
lead: 'You can copy a mounting plate without guessing where the middle of each hole is. Measure to the nearest rim from two edges and add the hole’s radius to both readings.'
action:
  label: 'Get the three centers'
  href: '#example'
photo: '../../../assets/topics/art/makerspace/hole-spacing.webp'
alt: 'A graduated square rests against a plate with a clipped upper right corner. Yellow lines locate the centers of three holes in an L.'
jump: 'Lay out a drill template on paper'
section: 'Pick a corner'
summary: 'Face the plate toward you with the clipped corner at the top right. Use the bottom left as zero. Write each position in millimeters, first how far right, then how far up. Each 4 mm hole has a 2 mm radius.'
inset:
  label: 'Three 4 mm holes'
  text: 'From the left and bottom edges, the gaps to the rims are (6, 4), (36, 4) and (6, 20) mm. Add 2 mm to each reading. Mark the centers at (8, 6), (38, 6) and (8, 22) mm.'
next:
  - label: 'Draw the plate in Inventor'
    href: '/cad/inventor-drawing/'
  - label: 'Locate holes in SOLIDWORKS'
    href: '/cad/solidworks-sketch/'
---

### Trace the plate

At the [Purdue Hackers makerspace](https://makerspace.purduehackers.com/), lay the plate on paper and trace the outside, including the clipped corner. Lift it away. Draw a small cross at each center, measuring right from the left edge and up from the bottom edge.

### Check the long side of the triangle

The bottom two crosses should be 30 mm apart. The left pair should be 16 mm apart. Measure from the upper left cross to the lower right one. You should get 34 mm on the diagonal.

### Look through all three holes

Set the plate back inside the outline. Each cross should sit in the middle of its hole. If all three are off in the same direction, check where you started measuring. A shifted pattern can pass all three distance checks.
