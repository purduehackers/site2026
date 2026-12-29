---
question: 'How do I turn a working circuit into a schematic in Altium Designer?'
title: 'Draw a PCB schematic from a working circuit | Purdue Hackers'
description: 'Trace one wire at a time from your prototype, name the connections in Altium Designer and check every pin with a friend at Purdue Hackers.'
heading:
  - 'Draw your'
  - 'schematic'
lead: 'Leave your circuit together and take a photo close enough to read the pin numbers. Follow one button’s wire to every pin it reaches, then connect those pins in Altium.'
action:
  label: 'Open Altium’s schematic guide'
  href: 'https://www.altium.com/documentation/altium-designer/schematic'
photo: '../../../assets/topics/art/hardware/pcb-schematic.webp'
alt: 'A controller schematic links the left button to connector pin 3 and test header pin 2.'
jump: 'From wires to a schematic'
section: 'One net'
summary: 'A net is a set of pins that are electrically connected. If a wire splits on the way to a button, follow both branches. You can give the whole thing one name.'
inset:
  label: 'A game controller'
  text: 'Mark three points on your photo for the LEFT signal. In this example they’re pin 1 on the left button, pin 3 on the cable connector and pin 2 on the test header.'
next:
  - label: 'Review the layout in Altium'
    href: '/hardware/pcb-layout-review/'
  - label: 'Check footprints against real parts'
    href: '/hardware/pcb-footprints/'
---

### Give every part a name

In [Altium Designer](https://www.altium.com/documentation/altium-designer/schematic), right-click your PCB project and choose **Add New to Project → Schematic**. Place a symbol for each part. Call the left button SW1 and the right one SW2. Put those names on the photo too, so you can still tell left from right when you flip the controller over.

### Connect the three pins

Choose **Place → Wire**. Click pin 1 on SW1, then pin 3 on the cable connector. Draw a short wire from pin 2 on the test header.

Choose **Place → Net Label**, press **Tab** and set **Net Name** to `LEFT`. Place the label on the first wire when you see the red cross. Put the same label on the short wire. On this sheet the two wires now share a net.

### Trade places

At [Hack Night](/hack-night/first-visit/), have a friend read the pins off the circuit. Open **View → Panels → [Navigator](https://www.altium.com/documentation/altium-designer/sch-pcb/navigator-panel)**, select your sheet and click `LEFT` under **Net / Bus**. Check for exactly those three pins. Repeat for the other button, power and ground.
