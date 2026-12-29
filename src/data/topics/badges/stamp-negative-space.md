---
question: 'Which parts of my Purdue Hackers stamp SVG will print in ink?'
title: 'Draw the ink areas of a passport stamp in Figma | Purdue Hackers'
description: 'Use Figma’s Subtract selection to draw a Hack Night stamp. Check which parts take ink, where the paper shows through and which way to face the art.'
heading:
  - 'Where ink'
  - 'prints'
lead: 'The clear parts inside the red outline of your stamp SVG will print in ink. We engrave away the black areas, leaving the rest of the rubber raised.'
action:
  label: 'See the badge and stamp SVGs'
  href: '/hack-night/badge-design/#artwork'
photo: '../../../assets/topics/art/badges/stamp-negative-space.webp'
alt: 'A cutout and its blue stamp impression both show a crescent moon with a star on the right.'
jump: 'Make a crescent moon print in ink'
section: 'Moon in ink'
summary: 'Look at the lightning bolt in our example files. On the badge, it’s solid black. On the stamp, the same bolt is a cutout. Try it in Figma with a crescent moon.'
inset:
  label: 'Which way is up?'
  text: 'Put a star to the right of the moon. It should be on the right in your SVG and on the passport page. We mirror the cutting file for you.'
next:
  - label: 'Print a full-size stamp proof'
    href: '/badges/stamp-size/'
  - label: 'Match stamps to their artwork'
    href: '/passports/stamp-index/'
---

### Draw the picture you want in ink

Overlap two filled circles in Figma and slide the top one a little to the right. Select both and choose [Subtract selection](https://help.figma.com/hc/en-us/articles/360039957534-Boolean-operations). Add a star beside the crescent. Save a copy of the pair on white so you can compare it with the stamp preview.

### Cut the moon and star out of the black

Draw a closed red outline (#FF0000) with no fill around the pair. Duplicate it. Give the copy a solid black fill (#000000), remove its stroke and put it behind the moon and star. Select just those three layers and choose **Subtract selection** again.

### Check where the ink goes

Slip a bright blue rectangle behind the design. Inside the red line, only the moon and star should turn blue. If the sky turns blue, undo the subtraction and put the black shape on the bottom.

Remove the rectangle and export just the black artwork and red outline as an SVG. During [artwork review](https://github.com/purduehackers/badges/blob/main/docs/workflow.md), compare the stamp impression with the copy you saved on white.
