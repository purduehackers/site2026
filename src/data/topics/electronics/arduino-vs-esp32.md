---
question: 'Should I use an Arduino UNO R3 or a Nano ESP32 for my first project?'
title: 'Arduino UNO R3 or Nano ESP32? | Purdue Hackers'
description: 'Compare the Arduino UNO R3 and Nano ESP32 for a first project. Count inputs, check for wireless features and see why the chip matters for our Sign.'
heading:
  - 'Arduino UNO'
  - 'or ESP32'
lead: 'We’d use an Arduino UNO R3 for a first project with buttons and lights. Pick the Nano ESP32 if you need Wi-Fi or Bluetooth Low Energy.'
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

The [UNO R3](https://docs.arduino.cc/hardware/uno-rev3/) has 14 digital pins. Six can control brightness with pulse width modulation, or PWM. On the [pin diagram](https://docs.arduino.cc/resources/pinouts/A000066-full-pinout.pdf), circle 9 and 10 for the lights and 2 and 4 for the buttons. The little `~` marks the PWM pins.

### Decide what talks to the board

If your game sends scores to a web server over Wi-Fi, the [Nano ESP32](https://docs.arduino.cc/hardware/nano-esp32/) has that radio built in. Its ESP32-S3 chip also supports Bluetooth Low Energy for a controller that talks directly to a phone. You can program both boards in Arduino IDE. Keep signals to the [Nano’s input pins](https://docs.arduino.cc/tutorials/nano-esp32/cheat-sheet/) at or below 3.3 V.

### Check the letters after ESP32

We ran out of PWM channels on the ESP32-S3 while building the [Purdue Hackers Sign](https://blog.purduehackers.com/posts/sign). We needed to dim several groups of LEDs independently. The S3 has [eight LED control channels](https://docs.espressif.com/projects/arduino-esp32/en/latest/api/ledc.html). The original ESP32 has 16, enough for the Sign. Your two lights only need two.
