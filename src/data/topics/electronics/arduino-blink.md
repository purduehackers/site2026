---
question: 'How do I upload my first Arduino sketch and blink the built-in LED?'
title: 'Blink the built-in LED on an Arduino UNO | Purdue Hackers'
description: 'Upload Blink in Arduino IDE 2, find the built-in light on an UNO R3 and change two numbers to give it a rhythm you can recognize at Hack Night.'
heading:
  - 'Your first'
  - 'Arduino blink'
lead: 'An Arduino UNO R3 already has a little LED marked L. Bring the board, a USB data cable and your laptop to Hack Night. We’ll use that light to see your first program run.'
action:
  label: 'Download Arduino IDE'
  href: 'https://www.arduino.cc/en/software/'
photo: '../../../assets/topics/art/electronics/arduino-blink.webp'
alt: 'An Arduino’s L LED glows below a timing diagram with 100 ms on and 900 ms off.'
jump: 'Upload Blink and change the beat'
section: 'One second'
summary: 'Blink turns the light on, waits, turns it off and waits again. Each wait is measured in milliseconds. Try making one flash fit neatly into a second.'
inset:
  label: 'Example rhythm'
  text: 'A 100 ms flash and a 900 ms pause add up to 1,000 ms. You’ll see one quick flash every second, like the tick of a clock.'
next:
  - label: 'Find a missing Arduino port'
    href: '/electronics/arduino-port/'
  - label: 'Compare two Arduino boards'
    href: '/electronics/arduino-vs-esp32/'
---

### Select your UNO

Connect the board to your laptop with a USB-B data cable. Open Arduino IDE 2 and choose the UNO and its port in the [board selector](https://docs.arduino.cc/software/ide-v2/tutorials/getting-started/ide-v2-uploading-a-sketch/). Install the board package if the editor asks.

### Open the example

Under File, choose Examples, then 01.Basics, then [Blink](https://docs.arduino.cc/built-in-examples/basics/Blink/). Click the right arrow to upload it. Watch L for a few seconds. It should spend a second on and a second off.

### Make the flash yours

Find the first `delay(1000)` after `HIGH` and change 1000 to 100. Change the second 1000, after `LOW`, to 900. Upload again. Film both versions up close. At [Checkpoints](/hack-night/checkpoints/), play them side by side so the back row can see the difference.
