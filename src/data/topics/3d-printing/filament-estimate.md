---
question: 'How do I convert meters of PLA in my slicer to grams for several prints?'
title: 'Convert meters of PLA to grams | Purdue Hackers'
description: 'Estimate the PLA for five prints from the length in your slicer. Check the filament diameter, material density and number of copies on the plate.'
heading:
  - 'How much'
  - 'PLA?'
lead: 'For 1.75 mm PLA with a density of 1.24 g/cm³, multiply the meters in your slicer by 2.98 to get grams. Five prints at 4.6 m each take about 69 g.'
action:
  label: 'See the five-print calculation'
  href: '#example'
photo: '../../../assets/topics/art/3d-printing/filament-estimate.webp'
alt: 'A loose yellow filament strand winds around three small reels with slotted flanges and visible coils.'
jump: 'How to count the filament once'
section: 'Five prints'
summary: 'We’re making five identical scoreboards for a tabletop game. Our first slice has just one scoreboard on the plate. We’ll use the same settings for all five.'
inset:
  label: 'Five separate runs'
  text: 'One run uses 4.6 m. Five runs use 5 × 4.6 m = 23 m. Multiply 23 m by 2.98 g per meter to get 68.54 g. Round the total to about 69 g.'
next:
  - label: 'Request several copies in PrintHive'
    href: '/3d-printing/multiple-parts/'
  - label: 'Check our filament options'
    href: '/3d-printing/materials/'
---

### Read the plate total

Slice the plate in Bambu Studio and look for the total filament length in the preview. Include supports in your slice. If all five scoreboards are already on the plate, use that length once.

### Where does 2.98 come from?

Picture a meter of filament as a long cylinder. A 1.75 mm strand has a radius of 0.0875 cm. Its volume is π × 0.0875² × 100, about 2.405 cm³. Multiply by the PLA density on your spool’s data sheet. At 1.24 g/cm³, that’s about 2.98 g per meter.

### Check the spool

Weigh the reel and subtract the weight of an identical empty reel. A 270 g reel with a 210 g empty weight leaves 60 g, about 9 g short. Before bringing your own spool to [Purdue Hackers](https://makerspace.purduehackers.com/#printing), ask us in #makerspace.
