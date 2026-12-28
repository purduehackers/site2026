---
question: 'Why does a thin wall disappear when I slice my 3D print?'
title: 'Fix thin walls missing from a sliced 3D print | Purdue Hackers'
description: 'If a divider vanishes after slicing, inspect one layer of your parts tray and widen the wall in CAD while keeping one compartment the same size.'
heading:
  - 'Missing'
  - 'thin walls'
lead: 'Can you see the divider in your parts tray until you hit Slice? Check a layer halfway up the tray. The slicer needs room to draw a line of plastic across it.'
action:
  label: 'See a sliced preview'
  href: 'https://help.prusa3d.com/article/first-print-with-prusaslicer-2-9_1753'
photo: '../../../assets/topics/art/3d-printing/thin-walls.webp'
alt: 'A single printed layer lines up with a tray divider separating screws from washers.'
jump: 'How to keep the divider'
section: 'One layer'
summary: 'A slicer turns your model into paths for the printer to follow. It can skip details below the minimum width in its settings. A solid floor can hide the missing divider when you look down at the tray.'
inset:
  label: 'Try a wider divider'
  text: 'Take a 0.3 mm divider up to 1.2 mm. Hold the left face still and the right compartment loses 0.9 mm. Check that your parts still fit there.'
next:
  - label: 'Control wall thickness in Fusion'
    href: '/cad/fusion-parameters/'
  - label: 'Check the scale of your tray'
    href: '/3d-printing/scale/'
---

### Look for a continuous line

Open the STL in Bambu Studio or PrusaSlicer. Pick a printer and nozzle profile, slice the tray and use the vertical slider to isolate a layer above the floor. Look for a path connecting the two outside walls.

### Change the width in CAD

Measure across the divider in your sketch. Widen it toward the compartment with room to spare. You can also try the [Arachne perimeter generator](https://help.prusa3d.com/article/arachne-perimeter-generator_352769) in PrusaSlicer. It varies the width of each line to follow narrow features.

### Check the revised file

Slice again with the same profile and follow the divider through a few layers. The preview depends on your settings. Send [Purdue Hackers the revised STL](https://print.purduehackers.com/submit) and tell us in the notes that the divider keeps your screws and washers separate.
