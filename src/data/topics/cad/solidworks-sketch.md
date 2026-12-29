---
question: 'How do I fully define a circle in a SOLIDWORKS sketch?'
title: 'Fully define a SOLIDWORKS sketch | Purdue Hackers'
description: 'Find what still moves in a SOLIDWORKS sketch. Use three dimensions to keep a button within thumb reach as you resize your game controller.'
heading:
  - 'Constrain'
  - 'your sketch'
lead: 'Drag the blue circle in your SOLIDWORKS sketch to see what moves. Use Smart Dimension to set its diameter and locate the center from two perpendicular edges.'
action:
  label: 'Try a wider controller'
  href: '#example'
photo: '../../../assets/topics/art/cad/solidworks-sketch.webp'
alt: 'A game controller’s button center sits 18 mm from the right and 14 mm from the bottom.'
jump: 'How to pin down a button'
section: 'Thumb reach'
summary: 'For a one-button game, cut the controller out of cardboard first. Hold it in your right hand, mark where your thumb lands and measure from the two edges closest to it.'
inset:
  label: 'Try a wider controller'
  text: 'A button 18 mm from the right edge sits 62 mm from the left on an 80 mm panel. Widen the panel to 100 mm and that second distance should become 82 mm.'
next:
  - label: 'Check for overlaps in the assembly'
    href: '/cad/solidworks-interference/'
  - label: 'Test the printed hole size'
    href: '/3d-printing/fit-test/'
---

### Give the button a size

Start a sketch on the flat front of a rectangular controller. Draw a circle near the lower right corner. Choose **Smart Dimension**, click the circle and place the dimension. Try a 12 mm diameter. Drag the center again. The circle can still move, but it should stay the same size.

### Locate the center

With **Smart Dimension** active, select the right edge and the circle’s center. Enter 18 mm. Repeat from the bottom edge to the center with 14 mm. Measuring from the right keeps the button under your thumb when the panel gets wider.

### Check the whole sketch

Look for **Fully Defined** in the status bar. If the circle turns black but the sketch still says **Under Defined**, look for another blue line or point. If it says **Over Defined**, check for a relation the circle picked up when you drew it.

Before you [build the enclosure](/hardware/3d-printed-enclosures/), widen the panel to 100 mm and check that the center stays 18 mm from the right.
