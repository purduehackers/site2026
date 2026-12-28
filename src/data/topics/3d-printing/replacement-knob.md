---
question: 'How do I measure a D shaft and 3D print a replacement volume knob at Purdue?'
title: '3D print a replacement knob for a D shaft | Purdue Hackers'
description: 'Measure the shaft on a volume control, draw the flat side of the opening in CAD and print a small test collar with Purdue Hackers before making the dial.'
heading:
  - 'Make a'
  - 'volume knob'
lead: 'Lost the volume knob on your speaker? Look at the end of the shaft. If it looks like a D, grab calipers and measure both the round part and the flat.'
action:
  label: 'Print a test collar'
  href: 'https://print.purduehackers.com/submit'
photo: '../../../assets/topics/art/3d-printing/replacement-knob.webp'
alt: 'A volume knob and a test collar have matching openings for a D-shaped shaft.'
jump: 'Where to draw the flat'
section: 'Two widths'
summary: 'Hold the caliper jaws against opposite round sides to get the diameter. Turn the calipers a quarter turn. Rest one jaw flush on the flat and the other against the opposite curve.'
inset:
  label: 'Locate the flat'
  text: 'Say the diameter is 6 mm and the second reading is 4.5 mm. Subtract the 3 mm radius from 4.5 mm. The flat sits 1.5 mm from the center.'
next:
  - label: 'Try several socket clearances'
    href: '/3d-printing/fit-test/'
  - label: 'Print legible labels around the dial'
    href: '/3d-printing/readable-text/'
---

### Sketch the socket

In SOLIDWORKS, Autodesk Fusion or Inventor, draw a circle the diameter of the shaft. Draw a line across it at the distance you calculated. Trim the short arc and the ends of the line to leave a closed D.

### Try a short collar

Sketch a larger circle around the D and extrude the area between them 4 mm. Send the collar to the [Purdue Hackers print queue](https://print.purduehackers.com/submit). If it binds, offset the D outward a little and try again. The shaft should turn as soon as you twist the collar.

### Line up the pointer

Turn the volume all the way down and note which way the flat faces. Cut the fitted D into the bottom of a wider cylinder. Use the angle of the flat to place the pointer at the lowest tick. Measure the exposed shaft and make the socket slightly shallower so the knob clears the panel.
