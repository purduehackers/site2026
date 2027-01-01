---
question: 'How big should the USB cutout in my case be so the plug goes all the way in?'
title: 'Size a USB cutout for the whole plug | Purdue Hackers'
description: 'Measure how far the plastic grip enters the case, then mark the opening from all four sides of your cable plug and check that it seats.'
heading:
  - 'USB port'
  - 'cutout'
lead: 'If your USB cable fits the board but stops short in the case, check where the plastic grip hits the wall. Part of that grip may need to slide inside.'
action:
  label: 'Calculate the insertion depth'
  href: '#example'
photo: '../../../assets/topics/art/makerspace/connector-cutout.webp'
alt: 'A USB plug faces a recessed socket. Yellow guides extend from its molded shoulder to the case opening.'
jump: 'How far does the grip go in?'
section: 'Side view'
summary: 'Plug the cable into the bare board. On a side sketch, mark the face of the socket and the front of the molded plastic grip. Add the outside face of the case wall where it’ll sit around the board.'
inset:
  label: 'A recessed socket'
  text: 'The socket sits 2.5 mm behind the outside of the case. A seated plug leaves 0.5 mm between grip and socket. The first 2 mm of plastic must fit inside the opening.'
next:
  - label: 'Print a test wall'
    href: '/hardware/3d-printed-enclosures/'
  - label: 'Place the socket on your PCB'
    href: '/hardware/pcb-edge/'
---

### Look at the plug head on

The plastic around the plug is called the overmold. Measure the widest and tallest parts of those first 2 mm. If the grip flares out, the section at the outside of the case can be wider than the end by the metal plug.

### Mark four edges

With the board in position and the wall off, measure where the grip lands on the front view. In our example, it spans 17 to 33 mm from the left and 4 to 12 mm from the bottom. Try half a millimeter extra on each side. That gives a 17 × 9 mm opening starting 16.5 mm from the left and 3.5 mm up.

### Compare the two side views

Before sending a case to [Purdue Hackers for printing](https://makerspace.purduehackers.com/#printing), try a cardboard wall in the same spot. Check that the plug reaches the same position as it did on the bare board.
