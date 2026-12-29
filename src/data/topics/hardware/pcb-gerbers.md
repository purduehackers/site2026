---
question: 'Which files do I export from KiCad to order a bare two-layer PCB?'
title: 'Export Gerber and drill files from KiCad | Purdue Hackers'
description: 'Get a bare PCB ready to order from KiCad. Pick the layers, export drill files and catch a missing hole before you send the ZIP to a board maker.'
heading:
  - 'Export your'
  - 'Gerbers'
lead: 'For a two-layer PCB, export Gerbers for both copper layers, both solder masks, any silkscreen and the board outline. Include the drill files in the same ZIP.'
action:
  label: 'Open KiCad’s beginner guide'
  href: 'https://docs.kicad.org/10.0/en/getting_started_in_kicad/getting_started_in_kicad.html'
photo: '../../../assets/topics/art/hardware/pcb-gerbers.webp'
alt: 'PCB artwork layers aligned over a drill pattern with four mounting holes and six header holes.'
jump: 'What goes in the ZIP?'
section: 'The layers'
summary: 'Each Gerber draws one layer. The drill files tell the board maker where to put holes and how big to make them. Export everything from the same saved board into an empty folder.'
inset:
  label: 'Count the holes'
  text: 'For a board with four unplated mounting holes and a six-pin through-hole header, look for four holes in the non-plated drill file and six in the plated one. Count any vias separately.'
next:
  - label: 'Prepare files for factory assembly'
    href: '/hardware/pcb-assembly/'
  - label: 'Check hole spacing against real parts'
    href: '/hardware/pcb-footprints/'
---

### Plot the board

Open **File → Plot** in KiCad’s PCB Editor. Choose **Gerber**, set the output folder and select the copper, mask and silkscreen layers you need. Include **Edge.Cuts** for the outline. If you’re ordering a stencil too, include the paste layer for that side. Click **Plot**.

### Add the drills

Click **Generate Drill Files**. If your board maker accepts **Excellon**, choose it and use the same origin as the Gerbers. KiCad separates plated and non-plated holes by default. Leave them separate unless your board maker asks you to combine them.

Click **Generate Drill File**, then zip the contents of the folder.

### Open the copy you’ll send

Extract the ZIP somewhere new. Load the Gerbers and Excellon drills in [GerbView](https://docs.kicad.org/10.0/en/gerbview/gerbview.html). Hide the copper and count the holes. Turn it back on and check that the header holes land in the middle of their pads.

Applying for a [Purdue Hackers µgrant](/projects/funding/)? Use this ZIP to get a quote for your project budget.
