---
question: 'How do I leave room for a screw head, washer and screwdriver around a mounting hole in KiCad?'
title: 'Leave room around PCB mounting holes | Purdue Hackers'
description: 'Draw two circles in KiCad to check a PCB mounting hole. Keep traces clear of the washer and make sure a driver can reach past nearby parts.'
heading:
  - 'Room for'
  - 'the screw'
lead: 'Center two circles on the mounting hole in KiCad. One marks where the screw head or washer sits. The other shows how much space the driver needs to reach the screw.'
action:
  label: 'Size the two circles'
  href: '#example'
photo: '../../../assets/topics/art/hardware/pcb-mounts.webp'
alt: 'A socket-head screw and washer line up over a mounting hole. PCB traces skirt the dashed yellow clearance circle.'
jump: 'Will the driver fit?'
section: 'Two circles'
summary: 'Measure the wider of the screw head and washer. Then look at the driver from the side. Which part of it passes the tall connector beside the hole? Measure that width too.'
inset:
  label: 'An example with a washer'
  text: 'A 7 mm washer and a 10 mm bit holder need radii of 3.5 and 5 mm. A connector wall 4 mm from the hole center clears the washer but overlaps the holder by 1 mm at the same height.'
next:
  - label: 'Measure mounting hole spacing'
    href: '/makerspace/hole-spacing/'
  - label: 'Find the precision screwdrivers'
    href: '/makerspace/precision-screwdrivers/'
---

### Draw the hardware

For an unplated hole with no copper pad, draw both circles on `User.Drawings` in KiCad 10’s PCB Editor. Use the hole center for both. The example shows the exact widths. Add room for the parts to shift within the hole and for your board maker’s tolerances.

### Keep traces away

Right-click the washer circle and choose **Create from Selection → Create Rule Area from Selection**. Choose the copper layer facing the washer. Under [Keepouts](https://docs.kicad.org/10.0/en/pcbnew/pcbnew.html), keep out tracks, vias and zone fills. Refill the zones and run the design rule check. Inspect nearby pads separately.

### Look from the side

Keep the driver circle as a drawing. For each part inside it, check whether the wider bit holder actually comes down that far. Using the iFixit set in the [Purdue Hackers makerspace](https://makerspace.purduehackers.com/)? Measure it with your chosen bit in place.
