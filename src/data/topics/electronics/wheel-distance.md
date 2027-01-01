---
question: 'How do I calibrate wheel encoder ticks per meter on my robot?'
title: 'Calibrate wheel encoder ticks per meter | Purdue Hackers'
description: 'Use two tape marks and a pair of encoder readings to measure ticks per meter. Check your result on a second stretch with a friend at Hack Night.'
heading:
  - 'Ticks to'
  - 'meters'
lead: 'Mark a straight stretch with tape. Find the change in one wheel’s encoder count between the marks and divide its absolute value by the distance in meters.'
action:
  label: 'See the tick calculation'
  href: '#example'
photo: '../../../assets/topics/art/electronics/wheel-distance.webp'
alt: 'A marked robot tire aligned with a reference stripe on a measuring tape.'
jump: 'Check a wheel against a tape measure'
section: 'Two marks'
summary: 'Pick a spot on the chassis you can see from the side, like the center of an axle. Line it up with the near edge of each strip of tape. Measure from near edge to near edge.'
inset:
  label: 'One straight run'
  text: 'The count goes from 184 to 1,624 over 1.20 m. That’s 1,440 ticks. Divide by 1.20 and you get 1,200 ticks per meter.'
next:
  - label: 'Read the direction of an encoder'
    href: '/electronics/encoder/'
  - label: 'Calculate each wheel’s path through a turn'
    href: '/electronics/turn-radius/'
---

### Keep the starting count

Write down what your program reports at both marks. You can leave the counter running. If the other wheel counts down as the robot rolls forward, keep that sign in your log and calculate its scale separately.

### Find the missing centimeters

At an estimated 1,250 ticks per meter, those 1,440 ticks would put the finish at 1.152 m. Your robot would report a trip 4.8 cm shorter than the one you measured. Try the new scale on a different stretch.

### Predict the distance

Have a friend at [Hack Night](https://events.purduehackers.com/events/hack-night) pick the next finish line and keep the tape measure turned over. Give them your prediction before they flip it. A change of 900 ticks at 1,200 ticks per meter puts the line 75 cm away.
