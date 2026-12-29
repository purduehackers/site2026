---
question: 'How do I 3D print a circuit board enclosure that fits my USB cable?'
title: '3D print a PCB enclosure at Purdue | Purdue Hackers'
description: 'Test a cable opening, export a lid and base from SOLIDWORKS, Fusion or Inventor, then send the STL files to the Purdue Hackers print queue in BHEE 280N.'
heading:
  - '3D print'
  - 'a case'
lead: 'Print the wall with the USB opening first. Try your cable with the board behind the wall and check that the plug goes all the way in before you print the whole case.'
action:
  label: 'Get the test STL and DXF'
  href: '#fit'
photo: '../../../assets/topics/art/hardware/3d-printed-enclosures.webp'
alt: 'Exploded view of a vented case, circuit board and base. The USB connector lines up with the highlighted opening.'
jump: 'From a circuit board to a case'
section: 'Test one wall'
summary: 'Measure the plastic around the plug. A 12 × 6 mm plug centered in our 14 × 8 mm opening leaves 1 mm on each side in the model. To change the size, edit the DXF and extrude the wall to match your case.'
inset: 'fit'
next:
  - label: 'Find the electronics bench'
    href: '/hardware/soldering/'
  - label: 'Get funding for parts'
    href: '/projects/funding/'
---

### Line up the board

Measure from one corner of the board to the mounting holes and the center of the USB port. Include the standoffs when you work out how high the port sits above the base. Leave room under the lid for the tallest component.

### Export the lid and base

Save each part as a separate STL in millimeters. In SOLIDWORKS, choose **Save As → STL → Options**. In Fusion, right-click the body and choose **Save As Mesh → STL (Binary)**. In Inventor, choose **Save Copy As → STL → Options**.

### Print at Purdue

Sign in to [PrintHive](https://print.purduehackers.com/submit) with your Purdue Hackers ID. With the test STL flat on the grid, check for **32 × 20 × 2 mm** in the preview. Once the cable fits, send the lid and base together. When both show **Completed**, check [staffed hours](https://makerspace.purduehackers.com/hours) and [message us](https://makerspace.purduehackers.com/#visit) before coming to BHEE 280N.
