---
question: 'How do I add readable labels and artwork to a PCB in EasyEDA?'
title: 'Put labels and art on your PCB in EasyEDA | Purdue Hackers'
description: 'Label a pocket synth in EasyEDA Standard, check the silkscreen against your board maker’s limits and see if a friend can find the octave buttons.'
heading:
  - 'Art on'
  - 'your PCB'
lead: 'In EasyEDA Standard, use Text on TopSilkLayer for the labels and Image on BottomSilkLayer for a drawing on the back. Leave room for the knobs and cables.'
action:
  label: 'See EasyEDA’s board layers'
  href: 'https://docs.easyeda.com/en/PCB/Layer-Manager/'
photo: '../../../assets/topics/art/hardware/pcb-silkscreen.webp'
alt: 'A pocket synthesizer with octave controls labeled above the switches.'
jump: 'Make the lettering readable'
section: 'Room for ink'
summary: 'Silkscreen is the ink on your board. We’d give a pocket synth two sets of labels, one for the person soldering the switches and one for the person playing it.'
inset:
  label: 'A pocket synth'
  text: 'Keep SW1 and SW2 next to the switches for assembly. Put OCTAVE − and OCTAVE + above the keys where the person playing can read them.'
next:
  - label: 'Fit a pointer to your synth knob'
    href: '/3d-printing/replacement-knob/'
  - label: 'Review a PCB layout in Altium'
    href: '/hardware/pcb-layout-review/'
---

### Choose the side

Select **TopSilkLayer** and use the [Text tool](https://docs.easyeda.com/en/PCB/PCB-Tools/) for the words on the front. For a tiny drawing on the back, switch to **BottomSilkLayer** and click **Image**. Size the drawing in **Insert Image** and place it on the board.

### Leave space around the pads

Check your board maker’s lettering limits. For [JLCPCB’s standard silkscreen](https://jlcpcb.com/blog/character-design-specifications), try solid letters 1.2 mm tall with strokes 0.2 mm wide. Leave at least 0.15 mm between the ink and openings in the solder mask. Aim for 0.25 mm where you have room.

### Try a silent demo

Print the board at actual size. Set the knobs and switches on the paper and lay a cable where it plugs in. Hand the print to someone at [Hack Night](/hack-night/first-visit/) and ask them to go up an octave. Watch which button they reach for.
