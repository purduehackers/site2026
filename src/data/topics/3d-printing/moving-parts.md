---
question: 'How do I 3D print a hinge that moves without assembly at Purdue?'
title: 'Design a print-in-place hinge | Purdue Hackers'
description: 'Make a folding desk sign with a print-in-place hinge. Test the pin clearance, check for trapped supports and try the swing at Purdue Hackers.'
heading:
  - 'Print a'
  - 'hinge'
lead: 'A folding desk sign can come off the printer in one piece, ready to open. Model the two panels as separate solids and leave space around every surface that moves.'
action:
  label: 'Print a sample hinge'
  href: 'https://print.purduehackers.com/submit'
photo: '../../../assets/topics/art/3d-printing/moving-parts.webp'
alt: 'A cutaway of the hinge between two upright panels reveals a 4 mm pin.'
jump: 'Where to leave a gap'
section: 'The pivot'
summary: 'Look at a door hinge. The short tubes around the pin are called knuckles. Give one panel the top and bottom knuckles and the pin between them. Give the other panel the middle knuckle so it can turn.'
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

Export both solids together in one STL with the tabs open and the pin pointing up. Check the support preview in the [Purdue Hackers print queue](https://print.purduehackers.com/submit). Tell the operator the pin needs to turn inside the middle knuckle. If supports fill the gaps, taper the undersides of the knuckles and check again.

### See where it catches

Turn the tabs slowly. If the middle knuckle rubs the one above it, increase the gap at that end. If the pin binds all the way around, try a 5 mm bore. Change one dimension per test so you know what helped.
