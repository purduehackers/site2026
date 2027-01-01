---
question: 'How do I trace pixel art as an SVG in Illustrator without rounding the corners?'
title: 'Trace pixel art on a grid in Illustrator | Purdue Hackers'
description: 'Use Illustrator’s grid and Pen tool to turn a pixel cat into a filled vector path for a Hack Night badge. Check every step against the original.'
heading:
  - 'Trace a'
  - 'pixel cat'
lead: 'Give each pixel one grid square in Adobe Illustrator. Click only where the outline turns. You can draw both ears of a tiny cat in one closed path.'
action:
  label: 'Get the cat outline'
  href: '#example'
photo: '../../../assets/topics/art/badges/bitmap-trace.webp'
alt: 'A pixel cat enlarged on a square grid with a yellow outline and a node at every corner.'
jump: 'Trace the ears square by square'
section: 'Seven across'
summary: 'Try the head first. Pick a grid crossing for the tip of the left ear. Count squares from that point, changing direction at each corner.'
inset:
  label: 'Follow the outline'
  text: 'Right 1, down 1, right 1, down 1, right 3, up 1, right 1, up 1, right 1, down 5, left 7, up 5. You should end where you started.'
next:
  - label: 'Trace a hand-drawn sketch'
    href: '/badges/sketch-to-svg/'
  - label: 'Design a Hack Night badge'
    href: '/hack-night/badge-design/'
---

### Set up the grid

In Illustrator’s **Guides & Grid** settings, set **Gridline every** to 10 px and **Subdivisions** to 1. In the **View** menu turn on [Show Grid and Snap to Grid](https://helpx.adobe.com/illustrator/desktop/measure-and-align/grids-and-guides/align-graphic-objects-with-grids.html).

### Walk around the ears

With the Pen tool, click the starting point and then each turn in the outline above. Lift your finger between clicks. Dragging makes a curve. Click the first point again to close the shape. Give it a black fill and remove the stroke.

### Count the pixels

The top row should have two black squares, the next row four and the last three rows seven each. That’s 27 pixels. For your own sprite, follow the outside edges of the filled squares the same way. Put the cat inside your Hack Night badge outline and check the SVG in [our viewer](https://badges.purduehackers.com/viewer).
