---
question: 'How much room does a hinged lid need to open next to a wall?'
title: 'Check lid clearance against a wall | Purdue Hackers'
description: 'Make a side view of your enclosure on paper. Swing a cutout around the hinge pin to find the corner that gets closest to the wall as the lid opens.'
heading:
  - 'Will the lid'
  - 'clear?'
lead: 'Hold a paper cutout of the lid at the center of its hinge pin and swing it over a side view of the box. Trace the back corner all the way from closed to open.'
action:
  label: 'Try a 9 mm gap'
  href: '#example'
photo: '../../../assets/topics/art/hardware/hinge-swing.webp'
alt: 'A side-view model shows a hinged lid swinging past vertical and leaving a small gap at the wall.'
jump: 'Why a lid catches halfway'
section: 'The corner'
summary: 'Draw a vertical line for the wall behind your box. Put the pin center 9 mm to its right. Start with the lid pointing right and stop when it points straight up.'
inset:
  label: 'Clear at both ends'
  text: 'Mark a corner 6 mm left of the pin and 8 mm above it. It reaches 6 mm back when closed and 8 mm back when open. Partway through, it reaches 10 mm back and crosses the wall.'
next:
  - label: 'Test a rotating joint in Fusion'
    href: '/cad/fusion-joints/'
  - label: 'Design a print-in-place hinge'
    href: '/3d-printing/moving-parts/'
---

### Draw the lid at full size

Include the thickness and any lip that sticks out behind the hinge. Mark the pin center on both sheets. If the pin sits outside the lid, leave a little extra paper to hold the pivot mark.

### Catch the widest point

Line up the marks and hold them together with a pencil tip. Turn the cutout until that rear corner is level with the pin. The 6 mm and 8 mm sides form a right triangle with a 10 mm diagonal. That diagonal is the radius of the corner’s path. [Purdue’s rotation notes](https://www.physics.purdue.edu/~jones105/phys22000_Fall2016/Phys22000_Lecture15.pdf#page=5) show how the radius relates to the distance along the arc.

### Move the box forward

Try the pin 12 mm from the wall. You should have 2 mm to spare at the tightest point. If your lid opens past vertical, keep turning to its actual stop. Watch the front edge too. It can reach much farther back than the hinge.
