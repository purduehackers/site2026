---
question: 'How can I check that my parts fit their KiCad footprints before I order a PCB at Purdue?'
title: 'Check your KiCad footprints before ordering | Purdue Hackers'
description: 'Match pin numbers, hole sizes and spacing to your parts in KiCad. Print a full-size board to catch the mistake we made on the Purdue Hackers Sign.'
heading:
  - 'Will your'
  - 'parts fit?'
lead: 'We went to put the parts on the first PCB for the Purdue Hackers Sign and found holes in the wrong places. Lay your parts on a full-size print of the board before you order.'
action:
  label: 'See our first board'
  href: 'https://blog.purduehackers.com/posts/sign'
photo: '../../../assets/topics/art/hardware/pcb-footprints.webp'
alt: 'A four-pin header above a paper footprint. Calipers show 7.62 mm between the outer pin centers.'
jump: 'Check a footprint against a part'
section: 'Pin to pin'
summary: 'A footprint is the pattern of pads and holes a part sits on. Two connectors can have the same number of pins and different spacing. Pitch is the distance from the center of one pin to the center of the next.'
inset:
  label: 'Four pins, three gaps'
  text: 'At a pitch of 2.54 mm, the centers of the first and last pins in a row of four sit 7.62 mm apart. At 2 mm pitch, that span is 6 mm.'
next:
  - label: 'Export the checked board from KiCad'
    href: '/hardware/pcb-gerbers/'
  - label: 'Match your connectors to a crimper'
    href: '/makerspace/crimpers/'
---

### Start with the part number

Find the recommended board layout in the datasheet for your exact connector. Check which side the drawing shows. If the drawing shows the bottom, mirror it before comparing pin positions with a top view of your board.

### Open the footprint

In KiCad’s Schematic Editor, choose Tools → [Assign Footprints](https://docs.kicad.org/10.0/en/eeschema/eeschema.html). Select the connector and open the footprint viewer. Match pad 1 to pin 1, then compare the pitch and drill diameters with the drawing.

### Put it on paper

Print the top view at 100% with page fitting off. Measure a known length on the print to check the scale. Set the connector on its holes and see whether its plastic housing crowds the part next to it.
