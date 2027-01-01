---
question: 'How far will a servo horn move a slider with a vertical slot?'
title: 'Calculate slider travel from a servo horn | Purdue Hackers'
description: 'Plot the arc of a servo horn on paper. Find how far a cardboard slider moves sideways and how much room the pin needs to move up and down.'
heading:
  - 'Servo'
  - 'travel'
lead: 'Draw the arc the pin on your servo horn follows. If the pin runs in a vertical slot, the horizontal distance between its leftmost and rightmost points gives you the slider’s travel.'
action:
  label: 'Try a 12 mm radius'
  href: '#example'
photo: '../../../assets/topics/art/hardware/servo-linkage.webp'
alt: 'A servo horn drives a slotted cardboard slider. Arrows show the horn’s arc and the slider’s horizontal travel.'
jump: 'How to draw the pin’s path'
section: 'Shifty eyes'
summary: 'Draw two pupils on one strip of cardboard and slide it behind a face with two eye holes. We want both eyes to look 6 mm left and 6 mm right.'
inset:
  label: 'One sideways glance'
  text: 'Put the pin 12 mm from the shaft center and swing the horn 30° to either side of straight up. The pin travels about 12.6 mm along the arc while the eyes move 12 mm from left to right.'
next:
  - label: 'Map the reach of a two-link arm'
    href: '/electronics/arm-reach/'
  - label: 'Test a pivot in Fusion'
    href: '/cad/fusion-joints/'
---

### Pick a hole on the horn

The horn is the little arm on the servo. Measure from the center of the shaft to the center of the hole you’ll use. Draw a circle with that radius and mark the top.

### Find the two extremes

Mark the circle 30° left and right of the top. Drop vertical lines from both marks to a horizontal ruler. For other symmetric swings up to 90° each way, multiply twice the radius by the sine of the angle on one side. [Purdue’s physics demo](https://www.physics.purdue.edu/demos/display_page.php?item=1S-30) shows how the slider follows the pin.

### Leave room above the pin

The pin rises about 1.6 mm on its way to the middle. Draw the slot that much taller than the pin’s diameter, plus a little clearance. Slide the strip between two parallel guides by hand. Mark the pin’s position at each end and in the middle to check that all three marks land inside the slot.
