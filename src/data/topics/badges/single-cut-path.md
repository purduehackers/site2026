---
question: 'How do I make one badge outline from overlapping shapes in Figma?'
title: 'Make one badge outline in Figma | Purdue Hackers'
description: 'Use Union in Figma to merge overlapping shapes into one Hack Night badge. Check the joins and make sure the exported SVG keeps the red outline.'
heading:
  - 'One badge'
  - 'outline'
lead: 'Select the overlapping shapes in Figma and choose Union selection. Give the result a centered red stroke so the laser cuts around the whole badge.'
action:
  label: 'Open the badge viewer'
  href: 'https://badges.purduehackers.com/viewer'
photo: '../../../assets/topics/art/badges/single-cut-path.webp'
alt: 'Three overlapping circles form a cloud. A single red cut line runs around the outside of all three.'
jump: 'Where the circles meet'
section: 'One piece'
summary: 'A cloud made of three circles is a good test. Group the circles and you still have three edges to cut. Union gives you a single silhouette, and you can still move each circle inside it.'
inset:
  label: 'A cloud to try'
  text: 'Start with a 100 px circle. Put a 70 px circle on either side, each center 50 px from the middle one. Move the big circle up 15 px.'
next:
  - label: 'Trace a drawing for the badge face'
    href: '/badges/sketch-to-svg/'
  - label: 'Preview your shape in colored acrylic'
    href: '/badges/acrylic-colors/'
---

### Build the cloud

Give all three circles a solid fill and remove their strokes. Leave the cloud’s face and the Hack Night lettering on separate layers. Select just the circles and choose **Union selection** from [Figma’s Boolean operations](https://help.figma.com/hc/en-us/articles/360039957534-Boolean-operations).

### Check the joins

Look at the cloud as a solid block of color. If a puff touches the rest at just one point, open the Union group in Layers and move that circle farther in. Check the middle for any little triangle of daylight.

### Follow the red line

Remove the group’s fill and add a #FF0000 stroke. Set its position to **Center**. Export the badge as an SVG, then reopen it and select the edge. You should see one closed red stroke all the way around the cloud. A red fill will fail our artwork check. Compare yours with the [Purdue Hackers example badge](/hack-night/badge-design/).
