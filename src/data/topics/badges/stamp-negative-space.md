---
question: 'Which parts of my Purdue Hackers stamp SVG will print in ink?'
title: 'Draw the ink areas of a passport stamp in Figma | Purdue Hackers'
description: 'Use Figma’s Subtract selection to draw a Hack Night stamp. Check which parts take ink, where the paper shows through and which way to face the art.'
heading:
  - 'Where ink'
  - 'prints'
lead: 'Inside a Hack Night stamp outline, black marks the rubber we remove. The rubber that stays behind picks up ink. In Figma, subtract the picture you want to print from a solid black shape.'
action:
  label: 'See the stamp example'
  href: '/hack-night/badge-design/'
photo: '../../../assets/topics/art/badges/stamp-negative-space.webp'
alt: 'A cutout and its blue stamp impression both show a crescent moon with a star on the right.'
jump: 'Make a crescent moon print in ink'
section: 'Moon in ink'
summary: 'Say you want a crescent moon on a fresh page in your Purdue Hackers passport. Make the moon first. You’ll use it twice, once to see the ink on paper and once to make a moon-shaped opening in the black artwork.'
inset:
  label: 'Which way is up?'
  text: 'Put one star to the right of the moon. Keep it on the right in your SVG and in the finished impression. We mirror the file for you.'
next:
  - label: 'Print a full-size stamp proof'
    href: '/badges/stamp-size/'
  - label: 'Match stamps to their artwork'
    href: '/passports/stamp-index/'
---

### Draw the crescent

Overlap two filled circles in Figma. Slide the top one a little to the right. Select both and choose [Subtract selection](https://help.figma.com/hc/en-us/articles/360039957534-Boolean-operations). The sliver left on the bottom layer is your moon. Add a star and save a copy of both on a white background.

### Take the moon out of the black

Make a solid black copy of the stamp silhouette with no stroke. Put it below the moon and star. Select those three layers and subtract again. Leave the red outline on a separate layer so it only follows the outer edge.

### Check what shows through

Slip a bright blue rectangle behind the design. You should see blue in the crescent and star. Remove the rectangle before exporting. During [artwork review](https://github.com/purduehackers/badges/blob/main/docs/workflow.md), compare the stamp impression with the picture you saved on white.
