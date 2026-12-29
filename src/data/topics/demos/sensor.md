---
question: 'How can I show a tiny change in a sensor reading at Purdue Hack Night?'
title: 'Show live sensor readings at Hack Night | Purdue Hackers'
description: 'Plot a light sensor’s readings in the Arduino IDE at Purdue Hack Night. Pass a shadow over the sensor twice so the room can follow the change.'
heading:
  - 'Plot your'
  - 'sensor'
lead: 'Share Arduino’s Serial Plotter at Checkpoints. Cover a light sensor for half a second, then for two seconds, and look for a second dip or peak about four times as wide.'
action:
  label: 'Open Arduino’s AnalogReadSerial example'
  href: 'https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/'
photo: '../../../assets/topics/art/demos/sensor.webp'
alt: 'Light from a phone reaches a photoresistor above a graph with a short dip and a longer one.'
jump: 'Make a shadow we can see'
section: 'Two waves'
summary: 'Point a phone flashlight at a working light sensor and prop the phone up so it stays put. Block the beam twice, leaving a couple seconds of light in between.'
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

For an analog light sensor on A0, open Arduino’s [AnalogReadSerial](https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/) example. Change `delay(1)` to `delay(100)` for about ten readings a second. Upload the sketch. In Arduino IDE 2, open the [Serial Plotter](https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-plotter/) and set it to 9600 baud.

### Check the light at your seat

Watch the line for a few seconds with your hand out of the way. Cover the sensor and see which way the line goes. If the reading is already at its limit in the light, move the flashlight farther away and try again.

### Let us guess

At [Checkpoints](/hack-night/checkpoints/), share the plot window. After the first shadow, ask us whether a longer one will change the height or width of the bump in the line. Block the same amount of light for two seconds and see who got it right.
