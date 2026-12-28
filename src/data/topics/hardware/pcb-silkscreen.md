---
question: 'How do I add readable labels and artwork to my PCB in EasyEDA at Purdue?'
title: 'Put labels and art on your PCB in EasyEDA | Purdue Hackers'
description: 'Choose a silkscreen layer in EasyEDA, size your lettering and test whether someone at Purdue Hackers can use your board with the labels alone.'
heading:
  - 'Art on'
  - 'your PCB'
lead: 'The silkscreen is the ink on your circuit board. Give the buttons names, mark which end is up and save a patch of space for a tiny drawing only you know about.'
action:
  label: 'See EasyEDA’s board layers'
  href: 'https://docs.easyeda.com/en/PCB/Layer-Manager/'
photo: '../../../assets/topics/art/hardware/pcb-silkscreen.webp'
alt: 'A pocket synthesizer with octave controls labeled above the switches.'
jump: 'Make the lettering readable'
section: 'Room for ink'
summary: 'Put the labels where you can still see them once you’ve built the whole thing. A cable plugged into a socket can cover a perfectly good label right when you need it.'
inset:
  label: 'A pocket synth'
  text: 'Keep SW1 and SW2 next to the switches for assembly. Put OCTAVE − and OCTAVE + above the keys where the person playing can read them.'
next:
  - label: 'Fit a pointer to your synth knob'
    href: '/3d-printing/replacement-knob/'
  - label: 'Check connector clearance in Altium'
    href: '/hardware/pcb-layout-review/'
---

### Choose the side

In EasyEDA Standard, select TopSilkLayer and use the [Text tool](https://docs.easyeda.com/en/PCB/PCB-Tools/) for the words you want on the front. Switch to BottomSilkLayer for a drawing on the back. A little revision number there helps you tell two versions apart.

### Leave space around the pads

Check your board maker’s lettering limits. For [JLCPCB’s standard silkscreen](https://jlcpcb.com/blog/character-design-specifications), try letters 1.2 mm tall with strokes 0.2 mm wide. JLCPCB asks for at least 0.15 mm between the ink and openings in the solder mask. Aim for 0.25 mm where you have room.

### Try a silent demo

Print the board at actual size and cover the places where the knobs go. Hand the print to someone at [Hack Night](/hack-night/first-visit/) and ask them to play an octave higher. Watch which button they reach for.
