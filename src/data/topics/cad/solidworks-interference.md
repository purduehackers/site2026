---
question: 'How do I find which parts overlap in a SOLIDWORKS assembly?'
title: 'Find interference in SOLIDWORKS | Purdue Hackers'
description: 'Track down the screw rubbing against a rover wheel. Run Interference Detection in SOLIDWORKS, identify the parts involved and measure the gap after a fix.'
heading:
  - 'SOLIDWORKS'
  - 'interference'
lead: 'Select just the tire in your rover assembly and run Interference Detection in SOLIDWORKS. Expand a result to see which part overlaps the tire in that position.'
action:
  label: 'Check the screw length'
  href: '#example'
photo: '../../../assets/topics/art/cad/solidworks-interference.webp'
alt: 'A screw protrudes through a camera bracket and touches a rover tire.'
jump: 'How to find the screw'
section: 'Wheel rub'
summary: 'Your rover rolled fine until you bolted on a camera mount. Check that the screw in the model matches the one you used, right down to how far it sticks out of the frame.'
inset:
  label: 'A quick estimate'
  text: 'The screw sticks out 6 mm toward a tire 4 mm from the frame. That’s 2 mm of overlap. Shorten the screw by 3 mm in the model and you should see a 1 mm gap.'
next:
  - label: 'Position a hole in SOLIDWORKS'
    href: '/cad/solidworks-sketch/'
  - label: 'Find tools to fit the wheel'
    href: '/makerspace/hand-tools/'
---

### Narrow the results

Open the resolved assembly. Select the tire and choose **Tools → Evaluate → Interference Detection**. Check that the tire is the only item under **Selected Components** and click **Calculate**.

### Look inside the tire

Expand a result to read both part names. Click the entry to highlight the overlap in red. Right-click it and choose **Zoom to selection**. The number beside the result tells you how much volume the screw and tire share.

### Measure the space you gained

Try the shorter screw in the model and calculate again. Once the overlap disappears, use **Tools → Evaluate → Measure**. Select the screw tip and the tire face nearest it to check the gap.

Each result describes one position. If the wheel steers, repeat the check at both ends of its travel. With the rover powered off, have a [teammate](/projects/teammates/) turn the real wheel by hand while you look for rub marks.
