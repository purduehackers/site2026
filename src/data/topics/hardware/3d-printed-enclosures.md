---
question: 'How do I 3D print an enclosure for a circuit board at Purdue?'
title: '3D print a PCB enclosure at Purdue | Purdue Hackers'
description: 'Test a cable opening, export a lid and base from SOLIDWORKS, Fusion or Inventor, then send the STL files to the Purdue Hackers print queue in BHEE 280N.'
heading:
  - '3D print'
  - 'a case'
lead: '3D printing an enclosure at Purdue? Print just the wall with the USB port first. Grab the cable you actually use and check that the plug fits before you print the whole case.'
action:
  label: 'Get the test piece'
  href: '#fit'
photo: '../../../assets/topics/art/hardware/3d-printed-enclosures.webp'
alt: 'Exploded view of a vented case, circuit board and base. The USB connector lines up with the highlighted opening.'
jump: 'From a circuit board to a case'
section: 'Test one wall'
summary: 'Say the plastic end of your cable measures 12 × 6 mm. This sample has a 14 × 8 mm opening, with 1 mm of space on each side. Measure your own plug and try it in the test piece.'
inset: 'fit'
next:
  - label: 'Find the electronics bench'
    href: '/hardware/soldering/'
  - label: 'Get funding for parts'
    href: '/projects/funding/'
---

### Line up the board

Measure the PCB, the mounting holes and the tallest component. Pick one corner as your reference. Measure from there to the center of the USB port and include the height of the standoffs. Check that the plug reaches all the way through the wall.

### Export the lid and base

Save each part as a separate STL in millimeters. In SOLIDWORKS, choose **Save As → STL → Options**. In Fusion, right-click the body and choose **Save As Mesh**. In Inventor, choose **Save Copy As → STL → Options**.

### Print at Purdue

Sign in to [our print queue](https://print.purduehackers.com/submit) with your Purdue Hackers ID. Compare the preview dimensions to your CAD model and pick a material. Collect your print in BHEE 280N during [staffed hours](https://makerspace.purduehackers.com/hours).
