---
question: 'How do I split a large model to fit the 3D printers at Purdue Hackers?'
title: 'Split a large 3D print into sections | Purdue Hackers'
description: 'Divide a 420 mm campus map into two prints that fit at Purdue Hackers. Pick a seam in CAD, line up the streets and join the pieces from behind.'
heading:
  - 'Too big'
  - 'to print?'
lead: 'Split a 420 × 170 mm campus map into two 210 × 170 mm pieces. Both fit flat on our Prusa, and you can join them with a backing strip.'
action:
  label: 'Check our printer sizes'
  href: 'https://makerspace.purduehackers.com/#printing'
photo: '../../../assets/topics/art/3d-printing/split-large-model.webp'
alt: 'Two 210 × 170 mm sections of a raised campus map line up over a yellow backing strip.'
jump: 'Where to split the map'
section: 'Two halves'
summary: 'We’d run the seam down a straight street near the middle of the map. Our Prusa bed measures 250 × 220 mm, so you can shift the cut 10 mm to miss a building and still fit a 220 mm half.'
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

Choose **Split** in SOLIDWORKS, **Split Body** in Autodesk Fusion or **Split → Split Solid** in Inventor. Use the plane to cut the solid and keep both bodies. Export each half as its own STL. In [PrintHive](https://print.purduehackers.com/submit), check **Printer fit** for each file. If you’re printing the backing strip too, add it as a third file.

### Match up the crosswalk

Set the halves side by side. Check the street at both ends and run a fingertip across the seam to feel for a step. Tape the front edges together while you attach the backing strip with an adhesive made for your plastic.
