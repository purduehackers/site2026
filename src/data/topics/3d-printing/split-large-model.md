---
question: 'How do I split and join a model too large for a 3D printer at Purdue?'
title: 'Split a large 3D print into sections | Purdue Hackers'
description: 'Divide a 420 mm campus map into two prints that fit at Purdue Hackers. Pick a seam in CAD, line up the streets and join the pieces from behind.'
heading:
  - 'Too big'
  - 'to print?'
lead: 'Keep your model at full scale and cut it where two pieces will be easy to line up. For a raised map of Purdue, we’d run the seam down the middle of a straight street.'
action:
  label: 'Check our printer sizes'
  href: 'https://makerspace.purduehackers.com/#printing'
photo: '../../../assets/topics/art/3d-printing/split-large-model.webp'
alt: 'Two 210 × 170 mm sections of a raised campus map line up over a yellow backing strip.'
jump: 'Where to split the map'
section: 'Two halves'
summary: 'A 420 × 170 mm map cut across its midpoint gives you two 210 × 170 mm pieces. Both fit flat on the 250 × 220 mm bed of the Prusa in the Purdue Hackers makerspace.'
inset:
  label: 'A backing strip'
  text: 'For a wall map, try a 30 × 150 × 2 mm strip across the back of the joint. Center it on the seam so 15 mm overlaps each half.'
next:
  - label: 'Submit both halves in one request'
    href: '/3d-printing/multiple-parts/'
  - label: 'Check which printer fits each half'
    href: '/vs/h2d-or-core-one/'
---

### Pick a path between buildings

Look straight down at your map. Place a cutting plane along the center of the street and check that it clears the buildings and lettering. Leave a crosswalk or a path running across the cut so you have something to line up later.

### Turn one solid into two

Use **Split** in SOLIDWORKS, **Split Body** in Autodesk Fusion or **Split Solid** in Inventor. Pick your plane as the cutting tool and keep both bodies. Export each half as its own STL and check the dimensions in [our print queue](https://print.purduehackers.com/submit).

### Match up the crosswalk

Set the halves side by side. Check the street at both ends and run a fingertip across the seam to feel for a step. Tape the front edges together while you attach the backing strip with an adhesive made for your plastic.
