---
question: 'How far apart should I put the shafts for two metric spur gears?'
title: 'Find the center distance for spur gears | Purdue Hackers'
description: 'Use module and tooth counts to lay out two spur gears on a mounting plate. Check the shaft spacing with pitch circles before you draw the holes.'
heading:
  - 'Spur gear'
  - 'spacing'
lead: 'For two standard external spur gears, add the tooth counts, multiply by the module and divide by two. That’s the distance from the center of one shaft to the center of the other.'
action:
  label: 'Try 20 and 40 teeth'
  href: '#example'
photo: '../../../assets/topics/art/hardware/gear-centers.webp'
alt: 'Two meshing spur gears on a mounting plate with the distance between their shafts marked.'
jump: 'Where to put the shaft holes'
section: 'Two circles'
summary: 'The module tells you how many millimeters of pitch diameter you get per tooth. Sketch each gear as a circle of that diameter. The two pitch circles should just touch.'
inset:
  label: 'Module 1.5'
  text: 'A 20-tooth gear has a 30 mm pitch diameter. A 40-tooth gear has a 60 mm pitch diameter. Add the radii to get 15 + 30 = 45 mm between shaft centers.'
next:
  - label: 'Measure centers on an existing plate'
    href: '/makerspace/hole-spacing/'
  - label: 'Locate a hole in SOLIDWORKS'
    href: '/cad/solidworks-sketch/'
---

### Read both part drawings

Look for matching modules and pressure angles. We’ll use two standard 20° gears with zero profile shift. If the drawings specify a different operating center distance for your pair, use that dimension.

### Give the teeth room to mesh

The teeth stick out past those pitch circles. In this example, standard full-depth teeth give you outside diameters of 33 and 63 mm. Using the outside radii would put the shafts 48 mm apart, with tooth tips barely touching.

### Mark both holes from one edge

Draw a horizontal line across your plate. Put the first center 25 mm from the left edge and the second at 70 mm. Working with a friend at [Hack Night](https://events.purduehackers.com/events/hack-night)? Have them check the distance between the two centers. If they get 48 mm, check which circles they used.
