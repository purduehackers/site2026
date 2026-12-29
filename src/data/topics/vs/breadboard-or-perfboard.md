---
question: 'When should I move my circuit from a breadboard to perfboard?'
title: 'Breadboard vs. perfboard for a prototype | Purdue Hackers'
description: 'Decide when to solder your prototype at Purdue Hackers. Map a working circuit to perfboard and check which connections you’ll need to recreate.'
heading:
  - 'Breadboard'
  - 'vs. perfboard'
lead: 'Keep the breadboard while you’re swapping parts. When the circuit works and you want to carry it around, move it to perfboard so you can solder the pieces in place.'
action:
  label: 'Find our soldering bench'
  href: '/hardware/soldering/'
photo: '../../../assets/topics/art/vs/breadboard-or-perfboard.webp'
alt: 'A pushbutton, resistor and jumper wires on a breadboard sit beside a perfboard with separate pads and soldered connections.'
jump: 'Which connections move with you?'
section: 'Flip it over'
summary: 'The holes on two boards can line up perfectly and still connect different things. Turn your perfboard over. Look for separate copper rings around each hole or copper strips joining groups of holes.'
inset:
  label: 'One row, three holes'
  text: 'On a typical breadboard, a jumper in A7, a resistor leg in B7 and a button pin in E7 all touch the same metal strip. On perfboard with separate pads, you’ll need to wire those three points together.'
next:
  - label: 'Trace the breadboard connections'
    href: '/electronics/breadboard-connections/'
  - label: 'Draw the circuit you just tested'
    href: '/hardware/pcb-schematic/'
---

### Save the working layout

Photograph the breadboard from directly above. Mark the three holes that share the button signal on your photo. Write down which pin on the microcontroller reads that signal and what happens when you press the button.

### Choose how much to copy

On [plain perfboard](https://www.sparkfun.com/protoboard-wombat-pth.html), you can put the button right under the hole in your case and run wires to it. To keep the layout you’ve already tested, try a [solderable breadboard](https://www.adafruit.com/product/1609) with groups of five connected holes.

### Move one control first

Disconnect power before moving the button and soldering its connections. Check the wiring against your photo, then reconnect power and try the button. If it still does what you wrote down, move on to the next control.

We keep [breadboards in the shop](https://makerspace.purduehackers.com/#electronics). To use the [Purdue Hackers soldering bench](/hardware/soldering/), check [staffed hours](https://makerspace.purduehackers.com/hours) and [ping us on Discord](https://makerspace.purduehackers.com/#visit) before you head over.
