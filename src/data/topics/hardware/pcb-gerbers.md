---
question: 'Which Gerber and drill files do I export from KiCad for my first PCB order at Purdue?'
title: 'Export Gerber and drill files from KiCad | Purdue Hackers'
description: 'Get a bare PCB ready to order from KiCad. Pick the layers, export drill files and catch a missing hole before you send the ZIP to a board maker.'
heading:
  - 'Export your'
  - 'Gerbers'
lead: 'For a bare PCB, send your board maker a ZIP of the Gerber layers and drill files they ask for. Export both from the same saved board into an empty folder.'
action:
  label: 'Open KiCad’s fabrication guide'
  href: 'https://docs.kicad.org/10.0/en/getting_started_in_kicad/getting_started_in_kicad.html'
photo: '../../../assets/topics/art/hardware/pcb-gerbers.webp'
alt: 'PCB artwork layers aligned over a drill pattern with four mounting holes and six header holes.'
jump: 'What goes in the ZIP?'
section: 'The layers'
summary: 'Each Gerber draws one layer of your PCB. For a two-sided board, include front and back copper, the solder mask on both sides, any silkscreen you drew and the board outline.'
inset:
  label: 'Count the holes'
  text: 'Say you’ve drawn four mounting holes and a row of six through-hole header pins. Hide the copper in the viewer. You should still see all ten holes in the drill files.'
next:
  - label: 'Prepare files for factory assembly'
    href: '/hardware/pcb-assembly/'
  - label: 'Check hole spacing against real parts'
    href: '/hardware/pcb-footprints/'
---

### Plot the board

Open File → Plot in KiCad’s PCB Editor. Choose Gerber, point it at your empty folder and select the layers you need. Include Edge.Cuts for the outline. Click Plot. If you’re ordering a stencil too, include the paste layer for that side.

### Add the drills

Click Generate Drill Files. If your manufacturer accepts Excellon, choose it and use the same origin as the Gerbers. Generate the files in that folder, then zip its contents.

### Open the copy you’ll send

Extract the ZIP somewhere new. Load the layers and Excellon drills in [GerbView](https://docs.kicad.org/10.0/en/gerbview/gerbview.html). Hide the copper, count the holes, then turn the copper back on. Check that the header holes land in the middle of their pads. Applying for a [Purdue Hackers µgrant](/projects/funding/)? Use this ZIP to get a quote for your project budget.
