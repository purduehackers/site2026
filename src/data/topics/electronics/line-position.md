---
question: 'How do I find the position of a black line between reflectance sensors?'
title: 'Find a line between reflectance sensors | Purdue Hackers'
description: 'Turn five reflectance readings into a signed distance from the center of a line follower. Try a strip of black tape and a tricky fork in the track.'
heading:
  - 'Find the'
  - 'black line'
lead: 'Give each sensor a position in millimeters. Take a weighted average of those positions, giving the sensors that see more of the black tape a bigger vote.'
action:
  label: 'Work out the offset'
  href: '#example'
photo: '../../../assets/topics/art/electronics/line-position.webp'
alt: 'Five reflectance sensors above a strip of dark tape that curves between the middle and right-hand sensors.'
jump: 'How far right is the tape?'
section: 'Five votes'
summary: 'Looking forward from the robot, label the sensors from left to right at −20, −10, 0, 10 and 20 mm. A positive answer means the line is to your right.'
inset:
  label: 'Between two sensors'
  text: 'For readings of 0, 0, 600, 400 and 0, only two sensors vote. The line sits (0 × 600 + 10 × 400) ÷ (600 + 400) = 4 mm right of center.'
next:
  - label: 'Calibrate one analog sensor'
    href: '/electronics/sensor-calibration/'
  - label: 'Plot two sensor readings in Arduino'
    href: '/electronics/serial-plotter/'
---

### Give every sensor a turn

Slide a strip of black tape on white paper past each sensor in turn. Record white and black for each sensor at the height you’ll use. Scale each channel separately so white reads 0 and black reads 1,000.

### Turn the readings into millimeters

Multiply each position by its reading. Add the products and divide by the sum of the readings. Try moving the tape to the left. You should see the answer cross zero and go negative.

### What happens at a fork?

Bring a Y made of tape to [Hack Night](https://events.purduehackers.com/events/hack-night). Two equally dark branches on opposite sides of center can give you zero with white paper under the middle sensor. Look for two separate peaks before trusting the average. If every reading looks like bare paper, report a lost line and skip the division.
