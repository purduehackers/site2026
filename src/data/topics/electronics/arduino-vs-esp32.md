---
question: 'Should I use an Arduino Uno or an ESP32 for my first hardware project at Purdue?'
title: 'Arduino UNO R3 or Nano ESP32? | Purdue Hackers'
description: 'Compare the Arduino UNO R3 and Nano ESP32 for a first project. Count inputs, check for wireless features and see why the chip matters for our Sign.'
heading:
  - 'Arduino UNO'
  - 'or ESP32'
lead: 'We’d use an UNO R3 for a first project with buttons and lights. Pick the Arduino Nano ESP32 if you need Wi-Fi or Bluetooth Low Energy. You can program both in the Arduino IDE.'
action:
  label: 'See how we built the Sign'
  href: 'https://blog.purduehackers.com/posts/sign'
photo: '../../../assets/topics/art/electronics/arduino-vs-esp32.webp'
alt: 'An Arduino Uno R3 beside a much smaller Nano ESP32, drawn to the same scale.'
jump: 'Count the pins you need'
section: 'On paper'
summary: 'Draw a controller for a two-player game. Give each player a button and a light. Draw a line from each part to the board and label it with what the board has to do.'
inset:
  label: 'Example'
  text: 'Two buttons take two inputs. Two lights take two outputs. If each light fades on its own, mark both outputs for independent brightness control.'
next:
  - label: 'Choose a language for a Pico'
    href: '/vs/pico-arduino-or-micropython/'
  - label: 'Match Nano ESP32 pins to code'
    href: '/electronics/pinout/'
---

### Count inputs and outputs

The [UNO R3](https://docs.arduino.cc/hardware/uno-rev3/) has 14 digital pins. Six can control brightness with pulse width modulation, or PWM. Circle two of those six for the lights and two other digital pins for the buttons.

### Decide what talks to the board

If your game sends scores to a web server over Wi-Fi, the [Nano ESP32](https://docs.arduino.cc/hardware/nano-esp32/) has that radio built in. Its ESP32-S3 chip also supports Bluetooth Low Energy for a controller that talks directly to a phone.

### Check the letters after ESP32

Our [Purdue Hackers Sign](https://blog.purduehackers.com/posts/sign) needs to dim several groups of LEDs independently. The original ESP32 has enough PWM channels for it. The ESP32-S3 runs out. Check the channel count on your exact chip before you commit to a board.
