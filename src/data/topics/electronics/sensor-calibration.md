---
question: 'How do I calibrate an Arduino analog sensor to read from 0 to 100?'
title: 'Calibrate an Arduino sensor from 0 to 100 | Purdue Hackers'
description: 'Turn raw Arduino readings into a percentage using two measured endpoints. Check the halfway mark and keep your game dial between 0 and 100.'
heading:
  - 'Calibrate'
  - 'a sensor'
lead: 'Read the sensor at both ends of the motion you want to use. Give those readings the values 0 and 100. For a game dial, that lets you use the whole screen with a small turn.'
action:
  label: 'Open the Arduino calibration example'
  href: 'https://docs.arduino.cc/built-in-examples/analog/Calibration/'
photo: '../../../assets/topics/art/electronics/sensor-calibration.webp'
alt: 'A dial points to 500, halfway between 180 and 820.'
jump: 'Turn raw readings into a percentage'
section: 'On the dial'
summary: 'Imagine a knob with a paper dial behind it. Draw marks for the start and finish of a comfortable turn. Add a third mark halfway along the arc so you can check your result.'
inset:
  label: 'Example readings'
  text: 'If the start reads 180 and the finish reads 820, the span is 640. A reading of 500 puts you 320 into that span, or exactly 50%.'
next:
  - label: 'Show the sensor readings live'
    href: '/demos/sensor/'
  - label: 'Make a knob for your dial'
    href: '/3d-printing/replacement-knob/'
---

### Collect two numbers

With a linear potentiometer already on A0, upload [AnalogReadSerial](https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/) and open Serial Monitor at 9600 baud. Hold the knob at each end mark. Write down a typical reading for each. You need two different numbers.

### Set the scale

In the line that sets `sensorValue`, replace `analogRead(A0)` with `map(analogRead(A0), 180, 820, 0, 100)`. Give [Arduino’s map function](https://docs.arduino.cc/language-reference/en/functions/math/map/) your two readings in place of 180 and 820. Inside `Serial.println`, replace `sensorValue` with `constrain(sensorValue, 0, 100)`. Upload again.

### Hand over the dial

At [Hack Night](/hack-night/first-visit/), ask a friend to land on 50 with the screen covered. Reveal the number. If it’s consistently off, compare the raw reading at your middle mark with the average of the two endpoints.
