---
question: 'Which GPIO number matches the D pins on an Arduino Nano ESP32?'
title: 'Match Nano ESP32 pin labels to GPIO numbers | Purdue Hackers'
description: 'On an Arduino Nano ESP32, D2 and GPIO5 point to the same pin. Check the IDE’s numbering mode and make a sketch work in either mode.'
heading:
  - 'Which pin'
  - 'is D2?'
lead: 'On the Arduino Nano ESP32, the pin marked D2 is GPIO5. If your wire is on D2, use D2 in the sketch. Arduino understands that label in either pin numbering mode.'
action:
  label: 'See the full pin map'
  href: 'https://support.arduino.cc/hc/en-us/articles/10483225565980-Select-pin-numbering-for-Nano-ESP32-in-Arduino-IDE'
photo: '../../../assets/topics/art/electronics/pinout.webp'
alt: 'Two labels, D2 and GPIO5, point to the same pin on a Nano ESP32.'
jump: 'What does a bare number mean?'
section: 'Trace a pin'
summary: 'Say you inherited a sketch with digitalRead(5) in it. Before you move a wire, find out which numbering system the person who wrote it had selected.'
inset:
  label: 'The same line of code'
  text: 'With Arduino numbering, digitalRead(5) reads D5. With GPIO numbering, it reads D2. The sketch compiles either way.'
next:
  - label: 'Compare the Nano ESP32 and UNO'
    href: '/electronics/arduino-vs-esp32/'
  - label: 'Trace the pin into your schematic'
    href: '/hardware/pcb-schematic/'
---

### Check the board name

Look for Nano ESP32 on the board and select Arduino Nano ESP32 in the IDE. The letters ESP32 show up on lots of different boards. Each one can put a different label beside GPIO5.

### Open the Tools menu

Find Pin Numbering and check whether you’re using “By Arduino pin” or “By GPIO number.” Find the printed label in [Arduino’s table](https://support.arduino.cc/hc/en-us/articles/10483225565980-Select-pin-numbering-for-Nano-ESP32-in-Arduino-IDE) and read across that row. If you’re following a tutorial that calls for GPIO8, for example, look for D5.

### Leave a clue for your teammate

For a button on D2, use `D2` in both `pinMode()` and `digitalRead()`. Sharing a board with a [Hack Night teammate](/projects/teammates/)? Take a photo of the labels and save it alongside the sketch. Next Friday, either of you can trace the wire without remembering the other person’s IDE settings.
