---
question: 'Why won’t matching net labels connect across two KiCad schematic sheets?'
title: 'Connect two schematic sheets in KiCad | Purdue Hackers'
description: 'Trace an LED signal from a controller to a child sheet in KiCad. Match a hierarchical label to a sheet pin and check both ends in Net Navigator.'
heading:
  - 'One signal'
  - 'two sheets'
lead: 'A local label connects wires on its own sheet. To carry a signal into a child sheet in KiCad, put a hierarchical label inside it and wire the matching pin on its parent.'
action:
  label: 'Trace the LED signal'
  href: '#example'
photo: '../../../assets/topics/art/hardware/pcb-net-labels.webp'
alt: 'A dotted line pairs the highlighted pin of a schematic sheet symbol with the matching input on the LED sheet.'
jump: 'Follow the wire into the LED sheet'
section: 'Find both'
summary: 'Let’s make a desk version of the Purdue Hackers Sign. Put a controller on the main sheet and the lights on a child sheet called LEDs. We want one signal to reach the first light.'
inset:
  label: 'The path to check'
  text: 'Start at controller U1 pin 6. Follow LED_DATA through the pin on the LEDs sheet symbol. You should end up at the data input on the first light, D1.'
next:
  - label: 'Draw a circuit in Altium'
    href: '/hardware/pcb-schematic/'
  - label: 'Check your KiCad footprints'
    href: '/hardware/pcb-footprints/'
---

### Look inside LEDs

Open the child sheet in KiCad 10’s Schematic Editor. If the wire from D1’s data input ends in a local label, remove that label. Use **Hierarchical Label** to place `LED_DATA` on the wire. Choose **Input** because the signal enters this sheet.

### Bring the pin out

Back on the main sheet, right-click the LEDs rectangle and choose **Sync Sheet Pins**. Select `LED_DATA` in the middle column, click **Add Sheet Pins** and place the pin on the rectangle’s border. If it’s already in the matched column, use the existing pin. Wire U1 pin 6 to it.

### See what’s connected

Open **View → Panels → [Net Navigator](https://docs.kicad.org/10.0/en/eeschema/eeschema.html)**. Use **Highlight Net** on the wire at U1. Look for U1 and D1 under their respective sheets. If you see the sheet pin but D1 is missing, zoom in where the label meets D1’s wire.
