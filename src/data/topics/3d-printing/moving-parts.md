---
question: 'How do I 3D print a hinge that moves without assembly?'
title: 'Design a print-in-place hinge | Purdue Hackers'
description: 'Make a folding desk sign with a print-in-place hinge. Test the pin clearance, check for trapped supports and try the swing at Purdue Hackers.'
heading:
  - 'Print a'
  - 'hinge'
lead: 'Model the two halves of a folding sign as separate solids and export them together in one STL. Try a 0.4 mm gap around the pin on a small test hinge first.'
action:
  label: 'Submit your test hinge'
  href: 'https://print.purduehackers.com/submit'
photo: '../../../assets/topics/art/3d-printing/moving-parts.webp'
alt: 'A cutaway of the hinge between two upright panels reveals a 4 mm pin.'
jump: 'Where to leave a gap'
section: 'The pivot'
summary: 'The short tubes around a hinge pin are called knuckles. Join the top and bottom knuckles and the pin to one panel. Join the middle knuckle to the other panel so it can turn around the pin.'
inset:
  label: 'First try'
  text: 'Try a 4 mm pin through a 4.8 mm bore. That leaves 0.4 mm all around. Start with another 0.4 mm gap above and below the middle knuckle.'
next:
  - label: 'Measure clearance for your hinge pin'
    href: '/3d-printing/fit-test/'
  - label: 'Check for supports inside the joint'
    href: '/3d-printing/supports/'
---

### Keep a little of each panel

Make a copy of your sign and trim each panel to a 15 mm wide tab beside the hinge. Keep the hinge full size. Swing the tabs in CAD to see whether their edges bump before the sign folds shut.

### Print the joint together

Export both solids in one STL with the tabs open and the pin pointing up. In [PrintHive](https://print.purduehackers.com/submit), open **Supports** in the preview. Check the gaps above and below the middle knuckle. If you see support material you couldn’t pull out, taper the undersides and check again. Tell the operator the joint needs to turn freely.

### See where it catches

Gently turn the tabs. If the middle knuckle rubs the one above it, widen the gap at that end. If the pin binds all the way around, try a 5 mm bore. That adds 0.1 mm of clearance on each side. Change one dimension at a time.
