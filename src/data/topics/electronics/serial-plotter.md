---
question: 'How do I label two lines in Arduino Serial Plotter and spot a clipped signal?'
title: 'Plot two named signals in Arduino IDE 2 | Purdue Hackers'
description: 'Run a sketch on an Arduino Uno that draws two lines in Serial Plotter. Spot where one peak goes flat and move the limit to check what caused it.'
heading:
  - 'Two lines'
  - 'in one plot'
lead: 'Send both numbers on one line, each with a name and a colon. Separate them with a comma. Arduino IDE 2 draws a point on each trace when it gets the newline.'
action:
  label: 'Get the plotter sketch'
  href: '#code'
photo: '../../../assets/topics/art/electronics/serial-plotter.webp'
alt: 'A monitor plots a rounded white waveform and a yellow signal clipped at both limits.'
jump: 'Find where the peak flattens'
section: 'One sample'
summary: 'Clipping happens when a value hits a limit and stays there while the input keeps going. We’ll make a sine wave on an Arduino Uno, double it and limit the result to the range from −150 to 150.'
inset:
  label: 'One line over USB'
  text: 'When the input reaches 81, doubling it gives 162. The board sends raw:81,limited:150. At the peak it sends raw:100,limited:150. Only the first number changed.'
next:
  - label: 'Decode garbled serial text'
    href: '/electronics/serial-monitor/'
  - label: 'Show a live light sensor reading'
    href: '/demos/sensor/'
---

### Draw a wave

Upload this sketch to your Uno. Once the upload finishes, open [Serial Plotter](https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-plotter/) at the top right of Arduino IDE 2 and choose 9600 baud. Look for the names `raw` and `limited`.

```cpp
void setup() {
  Serial.begin(9600);
}

void loop() {
  static int step = 0;
  int raw = round(100 * sin(step * PI / 20));
  int limited = constrain(2 * raw, -150, 150);
  Serial.print("raw:");
  Serial.print(raw);
  Serial.print(",limited:");
  Serial.println(limited);
  step = (step + 1) % 40;
  delay(50);
}
```

### Follow the flat part

Watch `limited` flatten at 150 while `raw` climbs to 100. The same thing happens upside down at the bottom. Change the upper limit to 190 and upload again. Only the top plateau should get higher and narrower.

### Trace a bug back to your sketch

For a sensor project, print the reading before and after your calculation on the same line. If the raw curve keeps climbing while the result flattens, share a screenshot and the calculation in #code on the [Purdue Hackers Discord](https://discord.gg/5paFjKzdPE).
