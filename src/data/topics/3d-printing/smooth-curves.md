---
question: 'How do I export a smoother STL when my circles look like polygons?'
title: 'Get smoother curves in your STL export | Purdue Hackers'
description: 'Round parts can turn into polygons on the way out of CAD. Adjust STL resolution in SOLIDWORKS, Autodesk Fusion or Inventor and compare the rims.'
heading:
  - 'Smoother'
  - 'curves'
lead: 'Look straight down at the rim of your planter. If the circle turned into a polygon when you saved the STL, export the original solid again at a finer resolution.'
action:
  label: 'Preview your STL'
  href: 'https://print.purduehackers.com/submit'
photo: '../../../assets/topics/art/3d-printing/smooth-curves.webp'
alt: 'Two planters with the same diameter, one with 12 sides and one with 48.'
jump: 'Where to change STL resolution'
section: 'Zoom in'
summary: 'An STL builds the curved wall of your planter out of flat triangles. Your CAD app decides how closely those triangles follow the curve. It calls that step tessellation.'
inset:
  label: 'A 40 mm diameter rim'
  text: 'With 12 equal sides, the rim cuts about 0.68 mm inside the circle at the middle of each edge. With 48 sides, the gap drops to about 0.04 mm.'
next:
  - label: 'Verify the exported diameter'
    href: '/3d-printing/scale/'
  - label: 'Fix gaps in the exported mesh'
    href: '/3d-printing/mesh-repair/'
---

### Check the sketch first

Open the sketch that made the rim. If you drew a polygon, each flat side is part of the design. Replace it with a circle. If the sketch already has a circle, go straight to the export settings.

### Let CAD add the triangles

In SOLIDWORKS, choose **Save As → STL → Options** and set **Resolution** to **Fine**.

In Autodesk Fusion, open **Utilities → Make → 3D Print**, choose **Export** and select STL. Turn on **Preview** and increase **Refinement** under **Refinement Settings**.

In Inventor, choose **High** under **Resolution** in the STL export options.

### Compare the outlines

Open each file in the [Purdue Hackers print preview](https://print.purduehackers.com/submit) at the same zoom. Look at the outline from above. You should see shorter straight edges around the same 40 mm rim. Submit just the finer copy.
