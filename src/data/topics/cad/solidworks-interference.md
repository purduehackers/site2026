---
question: 'How can I find overlapping parts in a SOLIDWORKS assembly at Purdue?'
title: 'Find interference in SOLIDWORKS | Purdue Hackers'
description: 'Track down the screw rubbing against a rover wheel. Run Interference Detection in SOLIDWORKS, identify the parts involved and measure the gap after a fix.'
heading:
  - 'SOLIDWORKS'
  - 'interference'
lead: 'Select the wheel in your SOLIDWORKS assembly and run Interference Detection. The results will show which parts overlap that wheel, right down to a screw tip.'
action:
  label: 'See the next Hack Night'
  href: 'https://events.purduehackers.com/events/hack-night'
photo: '../../../assets/topics/art/cad/solidworks-interference.webp'
alt: 'A screw protrudes through a camera bracket and touches a rover tire.'
jump: 'How to find the screw'
section: 'Wheel rub'
summary: 'Your rover rolled fine until you bolted on a camera mount. Bring it to Hack Night at Purdue. We’d start with the wheel closest to the new hardware. Check that the screw length in the model matches the one you used.'
inset:
  label: 'A quick estimate'
  text: 'The screw sticks out 6 mm past the frame. The tire sits 4 mm from the frame. A screw 3 mm shorter would leave a 1 mm gap in this model.'
next:
  - label: 'Adjust a hole in SOLIDWORKS'
    href: '/cad/solidworks-sketch/'
  - label: 'Find tools to fit the wheel'
    href: '/makerspace/hand-tools/'
---

### Narrow the results

Open the resolved assembly. With the wheel selected, open Tools, pick Evaluate and choose Interference Detection. Check that the wheel is the only item under Selected Components and click Calculate.

### Look inside the tire

Expand a result to read both part names. Click the entry to highlight the overlap in red. Right-click it and choose Zoom to selection. The number beside the result measures the volume the parts share.

### Measure the space you gained

Try a shorter screw in the assembly and calculate again. Once the overlap disappears, open Tools, pick Evaluate and use Measure to check the distance from the tip to the tire. If the wheel steers, repeat at each end of its travel. Each result describes one position. Have a [teammate](/projects/teammates/) turn the real wheel while you look for rub marks.
