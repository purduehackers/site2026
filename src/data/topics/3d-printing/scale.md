---
question: 'Why is my STL 25.4 times too small in the Purdue Hackers print queue?'
title: 'Fix an STL in inches or millimeters | Purdue Hackers'
description: 'A two-inch nameplate should measure 50.8 mm in the Purdue Hackers print preview. Fix the model units and check both sides before you submit.'
heading:
  - 'Fix your'
  - 'STL scale'
lead: 'If your two-inch nameplate shows up as 2 mm in the Purdue Hackers print queue, set Model units to Inches (in) and leave Scale at 100%.'
action:
  label: 'Check your STL size'
  href: 'https://print.purduehackers.com/submit'
photo: '../../../assets/topics/art/3d-printing/scale.webp'
alt: 'A 2 × 1 inch nameplate measured as 50.8 × 25.4 mm beside a ruler.'
jump: 'Check the conversion'
section: 'One inch'
summary: 'An STL stores the coordinates of triangles. It leaves out the unit. PrintHive starts in millimeters, so a file that uses inches comes in 25.4 times too small.'
inset:
  label: 'A desk nameplate'
  text: 'A 2 × 1 inch plate should read 50.8 × 25.4 mm. If you see 1290.3 mm on the long side, you’ve converted the inches twice.'
next:
  - label: 'Split a full-size model into sections'
    href: '/3d-printing/split-large-model/'
  - label: 'Send the correctly sized file'
    href: '/3d-printing/submit/'
---

### Check two edges

Lay the nameplate flat in the [print preview](https://print.purduehackers.com/submit) with its edges parallel to the grid. Compare the length and width under the model with your drawing. Divide each intended measurement in millimeters by the one you see.

### Match the file units

If the dimensions already match, keep millimeters. If both ratios are 25.4, set **Model units** to **Inches (in)**. To fix just one file in a batch, click its name and change the units under **More settings**. Check for 50.8 × 25.4 mm at **100%** scale.

### Save a copy for next time

Choose millimeters in the STL export options in SOLIDWORKS or Inventor. In Autodesk Fusion, right-click the body, choose **Save As Mesh** and set **Unit Type** to **Millimeter**. Give the file a name like nameplate-mm.stl so a teammate can use it at the default settings.
