---
question: 'Should I use an ultrasonic or a time-of-flight distance sensor for my Arduino project?'
title: 'Choosing a distance sensor for Arduino | Purdue Hackers'
description: 'Compare an HC-SR04 ultrasonic sensor with a VL53L1X optical sensor. Use a ruler and a real target to test what your project will see across a table.'
heading:
  - 'Pick a'
  - 'range sensor'
lead: 'For a flat target facing the sensor, try an HC-SR04 ultrasonic module. If you need to narrow the area you measure, try a VL53L1X optical time-of-flight sensor.'
action:
  label: 'Explore ultrasonic sensors'
  href: 'https://learn.adafruit.com/ultrasonic-sonar-distance-sensors/overview'
photo: '../../../assets/topics/art/electronics/distance-sensors.webp'
alt: 'An ultrasonic range finder and a smaller optical distance sensor beside a ruler.'
jump: 'Test the space around your target'
section: 'Two marks'
summary: 'Make a game controller out of a box. Sliding it toward or away from the sensor moves a paddle on screen. Mark both ends of the slide with tape and measure from the face of the sensor.'
inset:
  label: 'Example game'
  text: 'Set the left edge of the screen at 15 cm and the right edge at 55 cm. With the box 35 cm away, the paddle should sit in the middle.'
next:
  - label: 'Find an I2C device address'
    href: '/electronics/i2c-address/'
  - label: 'Show how distance changes the reading'
    href: '/demos/sensor/'
---

### Give sound a way back

The [HC-SR04](https://learn.adafruit.com/ultrasonic-sonar-distance-sensors/overview) times an echo. A broad, hard face on the box gives sound a good path back. Turn the box at an angle and the echo can bounce toward the next table. The module’s Echo pin sends a 5 V signal. Use a voltage divider before connecting it to a 3.3 V input.

### Choose what fits in view

The [VL53L1X](https://www.pololu.com/product/3415) times reflected light. Its full field of view is typically 27 degrees. If it picks up a cup beside the track, shrink the region of interest (ROI) in software to narrow the view.

### Play a round at Hack Night

At [Hack Night](/hack-night/first-visit/), ask someone to stop the box at 15, 35 and 55 cm while you watch the readings. Repeat with a cup beside the track. If the paddle gets stuck, check whether the reported distance matches the cup’s position.
