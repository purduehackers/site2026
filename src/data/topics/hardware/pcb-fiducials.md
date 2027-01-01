---
question: 'Where should I put fiducial marks on a PCB for JLCPCB assembly?'
title: 'Place three PCB fiducials for assembly | Purdue Hackers'
description: 'Lay out three fiducials on a 60 × 40 mm PCB. Use JLCPCB’s dimensions to check the copper dots, solder mask openings and distance to the edge.'
heading:
  - 'Three dots'
  - 'on your PCB'
lead: 'Give the pick-and-place camera three copper dots near three different corners. Measure from the outside of each dot’s clear area to the nearest board edge.'
action:
  label: 'See the three coordinates'
  href: '#example'
photo: '../../../assets/topics/art/hardware/pcb-fiducials.webp'
alt: 'Three yellow fiducials form a triangle around a board as a placement nozzle lowers a component onto its pads.'
jump: 'How close to the edge?'
section: 'Leave a ring'
summary: 'A fiducial gives the camera a point it can find on every copy of your board. For JLCPCB’s standard assembly service, we’ll use a 1 mm round copper pad with no hole and a 2 mm opening in the solder mask.'
inset:
  label: 'A 60 × 40 mm board'
  text: 'From the top left, measure right and then down in millimeters. Put the centers at (5, 5), (55, 5) and (5, 35). That leaves the bottom right corner free for a connector.'
next:
  - label: 'Check your Gerbers in KiCad'
    href: '/hardware/pcb-gerbers/'
  - label: 'Prepare the placement file'
    href: '/hardware/pcb-assembly/'
---

### Check who adds the marks

Read your assembler’s panel instructions before routing. [JLCPCB’s standard service](https://jlcpcb.com/help/article/how-to-add-edge-rails-fiducials-for-pcb-assembly-order) also requires edge rails, the extra strips used to hold the board. Ask whether the shop will put fiducials on those rails. Our example puts them on the board itself.

### Subtract the radius

Keep other copper out of the 2 mm circle around each pad. Its radius is 1 mm, so a center 5 mm from the edge leaves 4 mm clear. That clears the [3.35 mm minimum](https://jlcpcb.com/blog/fiducial-marks). Move the center to 4 mm and you’d have only 3 mm left.

### Look through the camera

At [Purdue Hackers’ next Hack Night](https://events.purduehackers.com/events/hack-night), show a friend the copper, solder mask and outline in your Gerber viewer. Can they find all three dots? Zoom in on each one and check for a trace or copper pour creeping into its ring.
