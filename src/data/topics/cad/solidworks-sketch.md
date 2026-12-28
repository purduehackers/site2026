---
question: 'How do I fully define a sketch in SOLIDWORKS for my project at Purdue?'
title: 'Fully define a SOLIDWORKS sketch | Purdue Hackers'
description: 'Find what still moves in a SOLIDWORKS sketch. Use three dimensions to keep a button within thumb reach as you resize your game controller.'
heading:
  - 'Constrain'
  - 'your sketch'
lead: 'Try dragging the blue circle in your SOLIDWORKS sketch. If the whole circle moves, locate its center. If it grows or shrinks, give it a diameter.'
action:
  label: 'Bring a sketch to Hack Night'
  href: '/hack-night/first-visit/'
photo: '../../../assets/topics/art/cad/solidworks-sketch.webp'
alt: 'A game controller’s button center sits 18 mm from the right and 14 mm from the bottom.'
jump: 'How to pin down a button'
section: 'Thumb reach'
summary: 'Say you’re building a one-button game for Hack Night at Purdue. Hold a cardboard controller in your right hand. Mark where your thumb lands and measure from the two edges closest to it.'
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

Start a sketch on the flat front of a rectangular controller. Draw a circle near the lower right corner. Choose Smart Dimension, click the circle and place the dimension. Try a 12 mm diameter.

### Tell it where your hand goes

With Smart Dimension active, select the right edge and the circle’s center. Enter 18 mm. Repeat from the bottom edge to the center with 14 mm. These two distances keep the button under your thumb as the panel gets wider.

### Check the whole sketch

Look for Fully Defined in the status bar. If SOLIDWORKS reports a conflict, check whether the circle already snapped to another feature. Keep the relation or dimension that matches your mark. Before you [build the enclosure](/hardware/3d-printed-enclosures/), try the wider panel and check the button again.
