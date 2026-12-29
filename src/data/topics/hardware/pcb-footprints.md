---
question: 'How can I check that my parts fit their KiCad footprints before I order a PCB?'
title: 'Check your KiCad footprints before ordering | Purdue Hackers'
description: 'Match pin numbers, hole sizes and spacing to your parts in KiCad. Print a full-size board to catch the mistake we made on the Purdue Hackers Sign.'
heading:
  - 'Will your'
  - 'parts fit?'
lead: 'Lay your parts on a full-size print of the board before you order it. We found misplaced holes on the first PCB for the Purdue Hackers Sign when we sat down to solder.'
action:
  label: 'Read how we built the Sign'
  href: 'https://blog.purduehackers.com/posts/sign'
photo: '../../../assets/topics/art/hardware/pcb-footprints.webp'
alt: 'A four-pin header above a paper footprint. Calipers show 7.62 mm between the outer pin centers.'
jump: 'Check a footprint against a part'
section: 'Pin to pin'
summary: 'A footprint is the pattern of pads and holes a part sits on. Two four-pin connectors can have different pitches. Pitch is the distance from the center of one pin to the center of the next.'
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

In KiCad’s Schematic Editor, choose **Tools → [Assign Footprints](https://docs.kicad.org/10.0/en/eeschema/eeschema.html)**. Select the connector and its footprint, then open the footprint viewer. Match pad 1 to pin 1 and compare the pitch and drill diameters with the datasheet.

### Put it on paper

In the PCB Editor, choose **File → Print**. For a connector on top, include front copper and the board outline. Set the scale to 1:1, show drill marks at actual size and turn off page fitting in the printer settings.

Measure a known length to check the print scale. Line up the first pin and look at the last one. If it misses by about 1.6 mm on a four-pin header, check whether you mixed up the two pitches. Make sure the plastic housing clears the part next door, too.
