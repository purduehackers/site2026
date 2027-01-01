---
question: 'How do I find a flywheel’s mass and center of gravity in SOLIDWORKS?'
title: 'Find a flywheel’s center of mass in SOLIDWORKS | Purdue Hackers'
description: 'Cut an off-center hole in a flywheel and read Mass Properties in SOLIDWORKS. Check the shift in millimeters and see what happens when you change density.'
heading:
  - 'Find the'
  - 'balance'
lead: 'Cut a hole to the right of a solid disk’s center and its center of mass moves left. Open Mass Properties in SOLIDWORKS to see how far it moved.'
action:
  label: 'Check your mass and offset'
  href: '#example'
photo: '../../../assets/topics/art/cad/solidworks-mass.webp'
alt: 'A flywheel with one hole on the right and a yellow balance marker to the left of its geometric center.'
jump: 'How to read the coordinates'
section: 'One hole'
summary: 'Here’s a question we’d put to the room at Checkpoints. If the whole flywheel were twice as dense, would the balance point move even farther from the hole?'
inset:
  label: 'At 2.70 g/cm³'
  text: 'The uncut disk weighs about 135.72 g. After the cut, look for 114.00 g and a center of mass at X = −4 mm, Y = 0, Z = 0.'
next:
  - label: 'Mate a wheel to an axle'
    href: '/cad/solidworks-mates/'
  - label: 'Keep two sizes in one part'
    href: '/cad/solidworks-configurations/'
---

### Put the origin in the middle

In a new part, sketch an 80 mm diameter circle at the **Front Plane** origin. Extrude it 10 mm using **Mid Plane**. That puts half the disk on each side of zero.

### Take out one circle

Looking straight at the front face, sketch a 32 mm diameter circle with its center 21 mm to the right of the origin at the same height. Use **Extruded Cut → Through All**. The hole takes out 16% of the disk’s volume.

### Double the density

Open **Tools → Evaluate → Mass Properties**. In **Options**, choose **Use custom settings**. Set length to millimeters, mass to grams and volume for density to cubic centimeters. Enter 2.70 for **Density** and click **OK**. Read **Mass** and check the **Center of mass** coordinates relative to the part origin. Try 5.40 next. The mass doubles to 228 g and the center stays 4 mm left because every bit of the disk gained mass in the same proportion.
