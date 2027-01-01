---
question: 'How do I fix elephant’s foot when the bottom edge of a 3D print catches?'
title: 'Fix a flared first layer with a chamfer | Purdue Hackers'
description: 'Check whether the bottom lip of a printed tab catches in its slot. Try a small chamfer in Autodesk Fusion and compare the fit on two pieces.'
heading:
  - 'Fix a flared'
  - 'first layer'
lead: 'If a printed tab slides partway in upside down but catches immediately right side up, check the edge that touched the print bed. A small bevel there gives the first layer room to spread.'
action:
  label: 'See the chamfer dimensions'
  href: '#example'
photo: '../../../assets/topics/art/3d-printing/first-layer-lip.webp'
alt: 'An enlarged corner shows the 45-degree bevel on the bottom edge of one of two mating prints.'
jump: 'Where to add the bevel'
section: 'Find the lip'
summary: 'Run a fingertip down the side of the tab. That little ridge at the bottom is called elephant’s foot. It forms when the printer presses the first layer of plastic against the bed.'
inset:
  label: 'A 20 mm wide tab'
  text: 'Try a 45° chamfer that goes 0.4 mm up and 0.4 mm in on both sides of the tab. Its bottom face measures 19.2 mm across in CAD. Just above the bevel it’s still 20 mm wide.'
next:
  - label: 'Measure the tile and opening'
    href: '/makerspace/caliper-measurements/'
  - label: 'Test clearance for a round peg'
    href: '/3d-printing/fit-test/'
---

### Turn the tab over

Try sliding the two puzzle pieces together from above. Flip the tab over and try again. If the tab slides in until the bottom lip catches, you’ve found the snag. If the whole tab binds, check its width against the slot first.

### Add a chamfer in Fusion

In Autodesk Fusion, open **Solid → Modify → Chamfer**. Select the two long bottom edges of the tab that rub against the slot. Choose **Equal Distance** and enter 0.4 mm. Turn the model on its side to check the new bevel.

### Compare two versions

Send one plain tab and one beveled tab to [Purdue Hackers’ print queue](https://print.purduehackers.com/submit). Keep the same face down on both. Try each in the same slot. The pieces should sit flat together with their top faces lined up.
