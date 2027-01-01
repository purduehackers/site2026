---
question: 'How do I stop an analog joystick from drifting without making it jump when I start to move?'
title: 'Stop joystick drift with a circular dead zone | Purdue Hackers'
description: 'Measure where your joystick rests, turn noisy readings into a circular dead zone and ease into motion in an Arduino game. Try a diagonal test.'
heading:
  - 'Stop'
  - 'stick drift'
lead: 'Measure where the joystick settles when you let go. Draw a little circle around those readings and start your speed at zero on the edge of that circle.'
action:
  label: 'Get the steering function'
  href: '#code'
photo: '../../../assets/topics/art/electronics/joystick.webp'
alt: 'A tilted thumbstick inside a yellow travel ring on a five-pin board.'
jump: 'Move smoothly in any direction'
section: 'At rest'
summary: 'Let the stick snap back from a few directions. Average the resting X and Y readings separately to find the center. Set the radius just beyond the farthest resting point.'
inset:
  label: 'Check a diagonal'
  text: 'From (506, 519) to (518, 535), the stick moves 12 counts on X and 16 on Y. That’s 20 counts from center, right on the edge of our dead zone.'
next:
  - label: 'Plot both joystick readings'
    href: '/electronics/serial-plotter/'
  - label: 'Calibrate a sensor from its endpoints'
    href: '/electronics/sensor-calibration/'
---

### Measure a full push

Measure the distance from center to the rim. A full push of 420 counts leaves 400 outside a [circular dead zone](https://learn.microsoft.com/en-us/windows/win32/xinput/getting-started-with-xinput) of 20. A distance of 220 asks for half speed.

### Ease into the turn

In your Arduino sketch, substitute your measurements. Call `steer(x, y)` at a steady interval with both raw readings. Each call moves `vx` and `vy` a quarter of the way toward the target velocity, measured as a fraction of top speed. Both reset inside the circle.

```cpp
float vx = 0, vy = 0;

void steer(float x, float y) {
  float dx = x - 506, dy = y - 519;
  float r = sqrt(dx * dx + dy * dy);
  if (r <= 20) {
    vx = vy = 0;
    return;
  }
  float speed = min(1.0f, (r - 20) / 400.0f);
  vx += (speed * dx / r - vx) / 4;
  vy += (speed * dy / r - vy) / 4;
}
```

### Aim for one pixel

At [Hack Night](https://www.purduehackers.com/#hack-night), ask a friend to nudge the cursor diagonally onto a tiny target. If turns feel sluggish, change both divisors from 4 to 2.
