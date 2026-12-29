---
question: 'How do I calibrate an Arduino analog sensor to read from 0 to 100?'
title: 'Calibrate an Arduino sensor from 0 to 100 | Purdue Hackers'
description: 'Turn raw Arduino readings into a percentage using two measured endpoints. Check the halfway mark and keep your game dial between 0 and 100.'
heading:
  - 'Calibrate'
  - 'a sensor'
lead: 'Measure the sensor at both ends of the turn you want to use. Pass those readings to Arduino’s map() so a small turn of your game dial covers the full range from 0 to 100.'
action:
  label: 'Open AnalogReadSerial'
  href: 'https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/'
photo: '../../../assets/topics/art/electronics/sensor-calibration.webp'
alt: 'A dial points to 500, halfway between 180 and 820.'
jump: 'Turn raw readings into a percentage'
section: 'On the dial'
summary: 'Slip a paper dial behind your knob. Mark the start and finish of a comfortable turn, then add a third mark halfway along the arc. That’s where you’ll check for 50.'
inset:
  label: 'Example readings'
  text: 'If the start reads 180 and the finish reads 820, the span is 640. A reading of 500 puts you 320 into that span, or exactly 50%.'
next:
  - label: 'Show the sensor readings live'
    href: '/demos/sensor/'
  - label: 'Make a knob for your dial'
    href: '/3d-printing/replacement-knob/'
---

### Read all three marks

With a linear potentiometer already on A0, upload [AnalogReadSerial](https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/) and open Serial Monitor at 9600 baud. Write down a typical reading at each of the three marks. If the two ends read the same, check the wiring before you go on.

### Set the scale

In AnalogReadSerial, replace `analogRead(A0)` with `map(analogRead(A0), 180, 820, 0, 100)`. Give [map](https://docs.arduino.cc/language-reference/en/functions/math/map/) your start and finish readings in place of 180 and 820. Change the print line to `Serial.println(constrain(sensorValue, 0, 100));` so turning past either mark keeps the output in range. Upload again.

### Hand over the dial

At [Hack Night](/hack-night/first-visit/), ask a friend to land on 50 with the screen covered. Reveal the number. If it’s consistently off at the middle mark, compare the raw reading you saved there with the average of the endpoints.
