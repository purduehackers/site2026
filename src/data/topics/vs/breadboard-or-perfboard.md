---
question: 'When should I move my circuit from a breadboard to perfboard at Purdue?'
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
  label: 'One line on your sketch'
  text: 'Say a jumper, a resistor leg and a button pin share a row. Circle all three on your sketch. On a board with separate pads, you’ll need to join the three points.'
next:
  - label: 'Trace the breadboard connections'
    href: '/electronics/breadboard-connections/'
  - label: 'Draw the circuit you just tested'
    href: '/hardware/pcb-schematic/'
---

### Save the working layout

Photograph the breadboard from directly above. Write down what each button does and which pins on the microcontroller you used. Leave the circuit together while you figure out where the parts will sit on the new board.

### Choose how much to copy

On [plain perfboard](https://www.sparkfun.com/protoboard-wombat-pth.html), you can arrange the parts around the controls on your case and add wires between pads. Want to keep the layout you’ve already tested? A [solderable breadboard](https://www.adafruit.com/product/1609) with groups of five connected holes makes that easier.

### Move one control first

Bring your new board to the [Purdue Hackers electronics bench](/hardware/soldering/). Start with one button and its connections. Check that the button still does what you wrote down before you move the rest. We keep breadboards in [the shop](https://makerspace.purduehackers.com/#electronics) if you want to try another layout.
