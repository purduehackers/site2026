---
question: 'How do I debounce an Arduino button that counts one press twice?'
title: 'Count each Arduino button press once | Purdue Hackers'
description: 'Find out why your Arduino button adds two points for one tap. Use a short debounce timer, count each new press and test a long hold.'
heading:
  - 'Button'
  - 'bounce'
lead: 'Hold the button down and watch your score. If it keeps climbing, you’re counting every trip through the loop. A quick burst of points right at the tap suggests contact bounce.'
action:
  label: 'Open Arduino’s Debounce sketch'
  href: 'https://docs.arduino.cc/built-in-examples/digital/Debounce/'
photo: '../../../assets/topics/art/electronics/button-bounce.webp'
alt: 'An arcade button beside a waveform showing a brief bounce followed by 50 ms of steady input.'
jump: 'How to count a single press'
section: 'Watch it'
summary: 'The metal contacts inside a pushbutton can touch and separate a few times before they settle. Print the time and the input level each time the raw reading changes.'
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

Save the latest raw reading and the last state you accepted. Start both at the button’s resting level. Every time the raw reading changes, save the new value and the time from `millis()`.

### Add the point once

Try the 50-millisecond window in [Arduino’s example](https://github.com/arduino/arduino-examples/blob/main/examples/02.Digital/Debounce/Debounce.ino). Once the reading holds steady that long, compare it with the accepted state. If they differ, update the state. Add one point only on a change to pressed. Accepting the release gets you ready for the next tap.

### Hand the game to someone else

Bring your game to [Hack Night at Purdue](/hack-night/first-visit/) and pass the controller across the table. Ask the next player to tap ten times, holding the last press for three seconds. You want ten points. If quick taps disappear, try a shorter window and repeat the test.
