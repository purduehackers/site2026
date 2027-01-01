---
question: 'How do I turn lidar angles and distances into x and y coordinates in Python?'
title: 'Convert a lidar scan to x and y in Python | Purdue Hackers'
description: 'Plot three lidar returns on graph paper with a short Python loop. See how three different bearings can put every point on the same wall.'
heading:
  - 'Plot a'
  - 'lidar scan'
lead: 'Put the scanner at the origin. For each return, multiply the range by the cosine of its angle to get x and by the sine to get y. Plot one dot at that pair.'
action:
  label: 'Try the Python loop'
  href: '#code'
photo: '../../../assets/topics/art/electronics/panorama-sweep.webp'
alt: 'Rangefinder rays ending in measured points on walls and a nearby obstacle, seen from above.'
jump: 'Can you spot the wall?'
section: 'Three rays'
summary: 'Draw x pointing right across the page and y pointing up. Our scanner faces along x, so a positive angle looks to its left. Keep the scanner still for the whole sweep.'
inset:
  label: 'A view from above'
  text: 'A wall sits 1 m straight ahead. The middle ray travels 1 m. The two rays at −45° and 45° each travel about 1.414 m to meet that same wall.'
next:
  - label: 'Run your first Python file in VS Code'
    href: '/software/first-python-file/'
  - label: 'Choose a distance sensor for Arduino'
    href: '/electronics/distance-sensors/'
---

### Try a tiny scan in Python

Use meters for distance. Start at −45° and add 45° per reading. This example keeps returns from 0.1 to 8 m and [converts degrees to radians](https://docs.python.org/3/library/math.html#math.radians) for the trig functions.

```python
from math import cos, sin, radians

ranges = [1.414, 1, 1.414]
for i, r in enumerate(ranges):
    angle = radians(-45 + 45 * i)
    if 0.1 <= r <= 8:
        x = r * cos(angle)
        y = r * sin(angle)
        print(round(x, 2), round(y, 2))
```

### Draw what came back

You’ll get (1, −1), (1, 0) and (1, 1). Use the same scale on both axes. At Purdue Hackers’ [Checkpoints](https://checkpoints.purduehackers.com/), show us the dots first and see if we can guess which way the scanner faced.

### Leave a gap for a missing reading

Change the middle range to 0. Both outer dots should stay put. With a [ROS 2 LaserScan](https://github.com/ros2/common_interfaces/blob/rolling/sensor_msgs/msg/LaserScan.msg), use each reading’s original index in `angle_min + i * angle_increment`. Those angles are already in radians. Use the message’s own range limits.
