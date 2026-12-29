---
question: 'How do I use millis() instead of delay() so my Arduino still reads a button?'
title: 'Use Arduino millis() to keep reading a button | Purdue Hackers'
description: 'Keep an Arduino button responsive between LED flashes. Save the time of the last change and use millis() to decide when to blink again.'
heading:
  - 'Blink without'
  - 'missing taps'
lead: 'Read the button every time through loop(). Use millis() to check whether 500 ms have passed since the LED last changed, then flip it and save the time.'
action:
  label: 'Open Blink Without Delay'
  href: 'https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/'
photo: '../../../assets/topics/art/electronics/millis.webp'
alt: 'A timing diagram above a breadboard shows a button tap between LED changes 500 ms apart.'
jump: 'Replace a half-second delay'
section: 'Keep time'
summary: 'A tap can start and finish inside a half-second delay. Give the LED its own timestamp so the sketch can check the button while it waits for the next flash.'
inset:
  label: 'Half a second'
  text: 'The LED changed at 1200 ms. At 1680 ms, only 480 ms have passed. At 1702 ms, flip the LED and save 1702 as the new timestamp.'
next:
  - label: 'Filter out extra button presses'
    href: '/electronics/button-bounce/'
  - label: 'Compare the original Blink sketch'
    href: '/electronics/arduino-blink/'
---

### Remember the last change

Put `unsigned long lastFlip = 0;` outside `loop()` so it survives between passes. Inside `loop()`, read the button and set `unsigned long now = millis();` to get the time in milliseconds since the sketch started.

### Decide whether to blink

Remove the half-second delay. Put the code that toggles the LED inside `if (now - lastFlip >= 500)` and set `lastFlip = now` inside that same block. Use “at least” because one trip through the loop can take the count from 499 to 501. Leave the button check outside the block.

### Try to sneak in a tap

Press and release the button while the LED is dark. Your sketch should respond before the light comes back on. Still missing taps? Check for other work that keeps `loop()` busy, like [playing a buzzer tone](https://blog.purduehackers.com/posts/i-reinvented-the-wheel) one pulse at a time.
