---
question: 'How do I use millis() instead of delay() so my Arduino still reads a button?'
title: 'Use Arduino millis() to keep reading a button | Purdue Hackers'
description: 'Keep an Arduino button responsive between LED flashes. Save the time of the last change and use millis() to decide when to blink again.'
heading:
  - 'Blink without'
  - 'missing taps'
lead: 'Read the button every time through loop(). When it’s time to change the LED, flip it and save the time. Arduino’s millis() tells you how long it’s been since the sketch started.'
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

Declare an `unsigned long` called `lastFlip` outside `loop()` and start it at zero. That way it survives between passes. Inside the loop, read the button and store `millis()` in another `unsigned long` called `now`.

### Decide whether to blink

Remove the half-second delay. Put the code that toggles the LED inside `if (now - lastFlip >= 500)` and set `lastFlip = now` inside that same block. Use “at least” because one trip through the loop can take the count from 499 to 501. Leave the button check outside the block.

### Try to sneak in a tap

Press and release between flashes. Did the sketch catch it? The [alarm clock on the Purdue Hackers blog](https://blog.purduehackers.com/posts/i-reinvented-the-wheel) had a similar problem at Hack Night. Its buzzer kept the board busy during button presses. That project gave the buzzer a separate thread. For a blinking LED, one loop and a timestamp will do.
