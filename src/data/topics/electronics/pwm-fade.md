---
question: 'Why does my Arduino LED fade look too bright halfway through, and how do I fix it?'
title: 'Smooth an Arduino LED fade with gamma correction | Purdue Hackers'
description: 'Give the dim end of an LED fade more time with gamma correction on an Arduino Uno. Compare the midpoint of two ramps on the same LED.'
heading:
  - 'A smoother'
  - 'LED fade'
lead: 'An LED that’s on half the time can look nearly as bright as one that’s always on. Use a gamma curve to give analogWrite() a smaller value halfway through your fade.'
action:
  label: 'Try the fade sketch'
  href: '#code'
photo: '../../../assets/topics/art/electronics/pwm-fade.webp'
alt: 'Six LEDs on a board glow progressively brighter from left to right.'
jump: 'Compare the two midpoints'
section: 'Halfway'
summary: 'We use pulse width modulation (PWM) to dim the colors on the Purdue Hackers Sign. It switches each light on and off quickly. The longer it stays on each cycle, the brighter it looks.'
inset:
  label: 'Halfway up the ramp'
  text: 'A straight ramp at its midpoint gives 255 × 0.5, about 128. With gamma set to 2.8, raise 0.5 to the power of 2.8 first. Multiply by 255 and round to get 37.'
next:
  - label: 'Explore the Sign’s color channels'
    href: '/tools/sign-colors/'
  - label: 'Time an LED without delay()'
    href: '/electronics/millis/'
---

### Keep one LED in view

Start with [Arduino’s Fade example](https://docs.arduino.cc/built-in-examples/basics/Fade/) working on an Uno R3 with an LED on pin 9. Watch the first moment it lights up. How much of the brightness change happens right there?

### Give the dim end more time

Upload this sketch. The value of `t` goes from zero to one in about two seconds, then back down. [Gamma correction](https://learn.adafruit.com/led-tricks-gamma-correction?view=all) keeps the middle of the ramp dimmer while leaving both ends in place.

```cpp
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  static int frame = 0;
  float t = (100 - abs(100 - frame)) / 100.0;
  int level = round(255 * pow(t, 2.8));
  analogWrite(9, level);
  frame = (frame + 1) % 200;
  delay(20);
}
```

### Pick a curve by eye

Try `1.0` in place of `2.8` for a straight ramp with the same 20 ms delay. If the first version stays dark too long and the second lights up too fast, try `2.0`.
