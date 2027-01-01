---
question: 'How do I scale my Hack Night badge SVG to an exact width and raise it in Autodesk Fusion?'
title: 'Scale and extrude a badge SVG in Fusion | Purdue Hackers'
description: 'Measure your Hack Night badge from wingtip to wingtip in Fusion. Use that width to scale the SVG, then raise the artwork on a flat lid.'
heading:
  - 'Raise your'
  - 'badge'
lead: 'Put your Hack Night badge on a project box. In Fusion, divide the width you want by the width of the imported sketch. Use that number to scale the artwork on the lid.'
action:
  label: 'Check the scale factor'
  href: '#example'
photo: '../../../assets/topics/art/cad/fusion-svg.webp'
alt: 'A dimension line spans an extruded winged badge with a raised four-pointed star and a Bézier curve below it.'
jump: 'From a flat SVG to a raised badge'
section: 'Wingspan'
summary: 'We’ll fit a pair of wings between two screws. Leave 3 mm on each side of the artwork. With 38 mm between the inside edges of the screw heads, that gives you 32 mm for the wings.'
inset:
  label: 'Scale factor'
  text: 'If the wings come in at 40 mm, divide 32 by 40 to get 0.8. Enter just 0.8 in Fusion. The wings should shrink to 32 mm across.'
next:
  - label: 'Draw a Hack Night badge'
    href: '/hack-night/badge-design/'
  - label: 'Test small raised lettering'
    href: '/3d-printing/readable-text/'
---

### Measure the wings

In a copy of your Hack Night badge SVG, keep just the closed shapes you want to raise. In Fusion, choose **Insert → Insert SVG**, pick the file and place it on the lid. Use **Inspect → Measure** to select two level wingtips and read their distance.

### Keep the middle in place

In the sketch, select the green artwork, click **Fix/UnFix** and press **Esc**. Open **Modify → Sketch Scale**. Select all the artwork, pick a point at the center of the badge and enter `0.8` for this example. Measure the tips again. If the wings won’t budge, check for [green curves you missed](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/SVG-file-imports-with-a-wrong-scale-into-Fusion-360.html).

### Give the star some height

Finish the sketch. Choose **Extrude** and select the wings and star. Leave the spaces between the feathers unselected. Set the distance to `0.6 mm` outward and the operation to **Join**. Turn the lid sideways to see the raised edges.
