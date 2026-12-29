---
question: 'Which two pins should I use on a four-pin push button?'
title: 'Find the right pins on a push button | Purdue Hackers'
description: 'Use a multimeter to find the two pairs inside a four-pin tactile button. Mark the contacts that connect only when you press the cap.'
heading:
  - 'Four pins'
  - 'one button'
lead: 'A common four-pin tactile button has two pairs of legs that stay connected. Pick one leg from each pair and you’ll get a connection between them only while you press.'
action:
  label: 'See inside the switch'
  href: 'https://learn.adafruit.com/adafruit-arduino-lesson-6-digital-inputs/push-switches'
photo: '../../../assets/topics/art/electronics/button-pins.webp'
alt: 'Inside a tactile button, one metal strip joins A to D and the other joins B to C.'
jump: 'Listen for the two pairs'
section: 'A tiny map'
summary: 'Disconnect power and take the button out of the circuit. Set it on paper and draw a dot beside each leg. Label the dots A, B, C and D going clockwise. Keep the button still.'
inset:
  label: 'Example pin map'
  text: 'If A and D stay connected and B and C stay connected, A and B make a working button. A and D would read the same way through every press.'
next:
  - label: 'Trace the rows around your switch'
    href: '/electronics/breadboard-connections/'
  - label: 'Count each button press once'
    href: '/electronics/button-bounce/'
---

### Start with the probes

Set a multimeter to [audible continuity](https://learn.adafruit.com/multimeters/continuity). Touch the probe tips together to hear the tone you’re listening for. Put one tip on leg A and leave the cap alone.

### Find the permanent pairs

Touch the other tip to B, C and D in turn. Draw a line from A to the leg that beeps. Check that the two remaining legs also beep together and draw their line.

### Try one from each line

Hold a probe on each of your chosen legs. Press and release the cap. You should hear a beep only while it’s down. Circle those legs on your drawing. If you’re [putting the button in a case](https://blog.purduehackers.com/posts/i-reinvented-the-wheel), mark the positions of all four holes while you’re at it.
