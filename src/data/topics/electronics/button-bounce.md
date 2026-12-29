---
question: 'How do I debounce an Arduino button that counts one press twice?'
title: 'Count each Arduino button press once | Purdue Hackers'
description: 'Find out why your Arduino button adds two points for one tap. Use a short debounce timer, count each new press and test a long hold.'
heading:
  - 'Button'
  - 'bounce'
lead: 'Wait for the button reading to stay steady for 50 ms, then add a point only when the state changes from released to pressed. A long hold should still score one point.'
action:
  label: 'Open Arduino’s Debounce sketch'
  href: 'https://docs.arduino.cc/built-in-examples/digital/Debounce/'
photo: '../../../assets/topics/art/electronics/button-bounce.webp'
alt: 'An arcade button beside a waveform showing a brief bounce followed by 50 ms of steady input.'
jump: 'How to count a single press'
section: 'Watch it'
summary: 'Hold the button down. If your score keeps climbing, check whether you’re adding a point every trip through the loop. A burst right at the tap suggests the contacts are bouncing.'
inset:
  label: 'A bouncy tap'
  text: 'At 100 ms the input goes HIGH, at 103 ms it drops LOW and at 108 ms it goes HIGH again. Start the 50 ms wait over at 108 ms.'
next:
  - label: 'Keep reading buttons with millis()'
    href: '/electronics/millis/'
  - label: 'Check which button legs are connected'
    href: '/electronics/button-pins/'
---

### Keep two readings

Save the latest raw reading and the last state you accepted. Start both at the button’s resting level. Every time the raw reading changes, save the new value and the time from `millis()`. Print those two numbers to see the bounce.

### Add the point once

Once the reading holds steady for 50 ms, compare it with the accepted state. If they differ, update the state. Count only the change to `HIGH` for the wiring in [Arduino’s example](https://github.com/arduino/arduino-examples/blob/main/examples/02.Digital/Debounce/Debounce.ino). With `INPUT_PULLUP` and a [switch to ground](https://docs.arduino.cc/tutorials/generic/digital-input-pullup), a press goes `LOW`. Either way, accept the release before counting another tap.

### Hand the game to someone else

At [Hack Night](/hack-night/first-visit/), pass the controller across the table. Ask the next player to tap ten times, holding the last press for three seconds. You want ten points. If quick taps disappear, try a shorter window and repeat the test.
