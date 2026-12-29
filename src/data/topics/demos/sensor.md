---
question: 'How can I show a tiny change in a sensor reading at Purdue Hack Night?'
title: 'Show live sensor readings at Hack Night | Purdue Hackers'
description: 'Plot a light sensor’s readings in the Arduino IDE at Purdue Hack Night. Pass a shadow over the sensor twice so the room can follow the change.'
heading:
  - 'Plot your'
  - 'sensor'
lead: 'A tiny shadow on your desk can make a big dent in a graph. At Hack Night, share a live plot of your sensor readings and tell us when you move your hand.'
action:
  label: 'Find the electronics bench'
  href: '/hardware/soldering/'
photo: '../../../assets/topics/art/demos/sensor.webp'
alt: 'Light from a phone reaches a photoresistor above a graph with a short dip and a longer one.'
jump: 'Make a shadow we can see'
section: 'Two waves'
summary: 'Hold a phone flashlight still above a light sensor you already have working. Pass your hand through the beam once quickly, then once slowly. Look for a short change in the line and a longer one.'
inset:
  label: 'How much did it move?'
  text: 'If the reading wanders between 410 and 415 and settles at 370 in shadow, your hand moved it by about 40 counts. That’s easy to spot beside a five-count wobble.'
next:
  - label: 'Calibrate your sensor readings'
    href: '/electronics/sensor-calibration/'
  - label: 'Film what the sensor picked up'
    href: '/media/motion/'
---

### Draw a line with the readings

Inside your Arduino loop, put `Serial.println(reading);` after each measurement. Replace `reading` with your sensor variable. Start with ten readings a second. Open the [Serial Plotter](https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-plotter/) in Arduino IDE 2 and match its baud rate to the one in your sketch.

### Check the light at your seat

Watch the line for a few seconds with your hand out of the way. Cover the sensor and see which way the line goes. If the reading is already at its limit in the light, move the flashlight farther away and try again.

### Let us guess

At [Checkpoints](/hack-night/checkpoints/), show us the quick pass first. Ask what’ll happen if you hold your hand there for two seconds. Lift it and let us watch the reading come back to where it started.
