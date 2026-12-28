---
question: 'How do I turn a working circuit into a PCB schematic at Purdue?'
title: 'Draw a PCB schematic from a working circuit | Purdue Hackers'
description: 'Trace one wire at a time from your prototype, name the connections in Altium Designer and check every pin with a friend at Purdue Hackers.'
heading:
  - 'Draw your'
  - 'schematic'
lead: 'Leave your circuit together. Take a photo close enough to read the pin numbers, then pick one button and write down every place its signal goes.'
action:
  label: 'Bring it to Hack Night'
  href: 'https://events.purduehackers.com/events/hack-night'
photo: '../../../assets/topics/art/hardware/pcb-schematic.webp'
alt: 'A controller schematic links the left button to connector pin 3 and test header pin 2.'
jump: 'From wires to a schematic'
section: 'One net'
summary: 'A net is a set of pins that are electrically connected. If a wire splits on the way to a button, follow both branches. You can give the whole thing one name.'
inset:
  label: 'A game controller'
  text: 'The left button connects to pin 3 on the cable and pin 2 on the test header. Write LEFT next to all three points on your photo.'
next:
  - label: 'Review the layout in Altium'
    href: '/hardware/pcb-layout-review/'
  - label: 'Check footprints against real parts'
    href: '/hardware/pcb-footprints/'
---

### Give every part a name

Place a symbol for each part on one schematic sheet. Call the two buttons SW1 and SW2. Put those names on the photo too, so you can tell which one is on the left when you flip the controller over.

### Draw the first connection

In [Altium Designer](https://www.altium.com/documentation/altium-designer/schematic), choose Wire from the Place menu. Click the first pin, then the next. Use Place → Net Label to name the wire. Two wires with the same net label on this sheet are connected.

### Trade places

At [Hack Night](/hack-night/first-visit/), have a friend read off the pin numbers from your circuit while you click LEFT in the [Navigator panel](https://www.altium.com/documentation/altium-designer/sch-pcb/navigator-panel). Check that every pin they call out lights up on screen. Look for any extras, too.
