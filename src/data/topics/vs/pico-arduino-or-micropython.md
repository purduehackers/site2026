---
question: 'Should I program my Raspberry Pi Pico with Arduino or MicroPython at Hack Night?'
title: 'Arduino vs. MicroPython on a Raspberry Pi Pico | Purdue Hackers'
description: 'Try the LED on an original Raspberry Pi Pico. Run a command in MicroPython or upload the Arduino Blink sketch and change the timing at Hack Night.'
heading:
  - 'Arduino'
  - 'vs. MicroPython'
lead: 'Use Arduino if you’ve got a sketch you want to adapt for your Pico. Pick MicroPython if you’d like to type a command and see the board respond right away.'
action:
  label: 'Bring your Pico to Hack Night'
  href: 'https://events.purduehackers.com/events/hack-night'
photo: '../../../assets/topics/art/vs/pico-arduino-or-micropython.webp'
alt: 'A Pico board with its indicator lit beside the USB socket and a square wave showing equal time on and off.'
jump: 'Try the LED without extra parts'
section: 'One light'
summary: 'Bring a USB data cable and the original Raspberry Pi Pico to Hack Night at Purdue. We’ll use the little green LED wired to pin 25 on that model. Pick one of the two ways to make it blink.'
inset:
  label: 'One blink per second'
  text: 'Give the LED 500 milliseconds on and 500 off. Want two blinks per second? Cut each wait to 250 milliseconds. The two waits add up to one full blink.'
next:
  - label: 'Compare the UNO and Nano ESP32'
    href: '/electronics/arduino-vs-esp32/'
  - label: 'Read a button between blinks'
    href: '/electronics/millis/'
---

### Upload a sketch with Arduino

Install the [Arduino-Pico board package](https://arduino-pico.readthedocs.io/en/latest/install.html) and select Raspberry Pi Pico. Open **File → Examples → 01.Basics → Blink**. Change both delays to 500. For the first upload, hold BOOTSEL as you plug in the board, select **Tools → Port → UF2 Board** and click Upload.

### Try the MicroPython prompt

With [MicroPython for Pico](https://micropython.org/download/RPI_PICO/) installed, select the Pico interpreter in Thonny. In the Shell, enter `from machine import Pin`, then `led = Pin(25, Pin.OUT)`. Run `led.toggle()` a few times. Each time you run it, the light switches on or off.

### Test your timing

Say you want the heartbeat of a tiny cardboard robot. Try a quick flash and a long pause. In [Blink](https://docs.arduino.cc/built-in-examples/basics/Blink/), use 100 milliseconds on and 900 off. In MicroPython, run `import time`. In your loop, turn the LED on, call `time.sleep_ms(100)`, turn it off and call `time.sleep_ms(900)`.
