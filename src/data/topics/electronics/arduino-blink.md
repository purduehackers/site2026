---
question: 'How do I upload my first Arduino sketch and blink the built-in LED?'
title: 'Blink the built-in LED on an Arduino UNO | Purdue Hackers'
description: 'Upload Blink in Arduino IDE 2, find the built-in light on an UNO R3 and change two numbers to give it a rhythm you can recognize at Hack Night.'
heading:
  - 'Your first'
  - 'Arduino blink'
lead: 'Select your UNO R3 and its port in Arduino IDE 2, then upload the Blink example. The little LED marked L should turn on for a second, then off for a second.'
action:
  label: 'Download Arduino IDE'
  href: 'https://www.arduino.cc/en/software/'
photo: '../../../assets/topics/art/electronics/arduino-blink.webp'
alt: 'An Arduino’s L LED glows below a timing diagram with 100 ms on and 900 ms off.'
jump: 'Upload Blink and change the beat'
section: 'One second'
summary: 'Watch the L light for a few seconds after you plug in your UNO. Change the two waits in the sketch so you can tell when it’s running your version.'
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

Open **File → Examples → 01.Basics** and choose [Blink](https://docs.arduino.cc/built-in-examples/basics/Blink/). Click the right arrow to upload it. Watch L for a few seconds.

### Make the flash yours

Change the `delay(1000)` after `HIGH` to `delay(100)` and the one after `LOW` to `delay(900)`. Upload again. Look for a quick flash every second. For [Checkpoints](/hack-night/checkpoints/), film both versions up close so the back row can see the difference.
