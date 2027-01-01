---
question: 'How do I design a one-color maker’s mark that works as a favicon?'
title: 'Draw a maker’s mark on a 16-pixel grid | Purdue Hackers'
description: 'Draw a one-color snail in Illustrator, leave a spiral of empty squares in its shell and check how the mark looks at the size of a browser tab icon.'
heading:
  - 'Make a tiny'
  - 'signature'
lead: 'Start with the smallest place you’ll sign your work. For a favicon, try a 16 × 16 pixel square. Give each pixel a cell on a grid and draw with a single color.'
action:
  label: 'Try the snail pattern'
  href: '#example'
photo: '../../../assets/topics/art/design/logo-grid.webp'
alt: 'A golden snail mark on a sixteen-square grid sits beside a reduced copy.'
jump: 'Give your snail a shell'
section: 'One pixel'
summary: 'Open a few sites from the Purdue Hackers Webring in separate tabs. Look at the tiny pictures beside their titles. What would make a snail stand out in that lineup?'
inset:
  label: 'A snail on the grid'
  text: 'Give the snail a foot 14 squares long and two high. Rest a 9 × 9 shell on the left end. On the right, add a 4 × 4 head with one empty square for an eye.'
next:
  - label: 'Fix a clipped SVG export'
    href: '/design/svg-viewbox/'
  - label: 'Join the Purdue Hackers Webring'
    href: '/publishing/join-webring/'
---

### Divide the square

In Illustrator, zoom in on a 16 × 16 px artboard. Click the top left corner with the [Rectangular Grid tool](https://helpx.adobe.com/illustrator/desktop/draw-shapes-and-paths/draw-shapes/draw-rectangular-and-polar-grids.html). Use that corner as the reference point. Set width and height to 16 px, both divider counts to 15 and both skews to zero. Leave Fill Grid off and use a thin stroke so you can see the cells.

### Paint around the spiral

Select the grid and choose **Object → Live Paint → Make**. Press **K** for the Live Paint Bucket. Pick one fill and drag through the cells to draw the snail. Leave a winding strip of empty cells in the shell. Give the head two antennae.

### Check the spiral

Select the whole grid and set its stroke to None. Use **File → Export → Export for Screens** to save the artboard as a PNG at 1×. View it at actual size. If the shell looks solid, take one turn out of the spiral and open up the gap.
