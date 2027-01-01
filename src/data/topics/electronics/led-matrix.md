---
question: 'How do I map x and y to a pixel number on a serpentine LED matrix?'
title: 'Map a serpentine LED matrix in Arduino | Purdue Hackers'
description: 'Reverse the column on odd rows of an 8×8 NeoPixel matrix. Run a dot down the left edge, then light the five pixels in the Purdue Hackers glider.'
heading:
  - 'Map an'
  - 'LED matrix'
lead: 'When an LED strip snakes across a grid, flip the column number on every other row. A dot moving straight down the left edge will tell you if you got it right.'
action:
  label: 'See the chase code'
  href: '#code'
photo: '../../../assets/topics/art/electronics/led-matrix.webp'
alt: 'A yellow light chase snakes across the first four rows of an eight-by-eight LED panel.'
jump: 'Follow one column down the grid'
section: 'The U-turn'
summary: 'Start at the top left with pixel 0. Count x to the right and y down, both from zero. On an 8×8 matrix, the first row ends at 7. Pixel 8 sits directly below it.'
inset:
  label: 'One step down'
  text: 'Start at (2, 0) on pixel 2. Drop to (2, 1) and count back from the right. That’s 8 + (7 − 2) = 13. Drop again to (2, 2) and you get 16 + 2 = 18.'
next:
  - label: 'See how the Sign mixes colors'
    href: '/tools/sign-colors/'
  - label: 'Draw a pixel mosaic in p5.js'
    href: '/creative-coding/pixel-mosaic/'
---

### Turn a point into a strip number

Multiply the row by the width. Add `x` on even rows and `width - 1 - x` on odd rows. This works for [horizontal rows](https://learn.adafruit.com/adafruit-neopixel-uberguide/neomatrix-library) with the first one running to the right.

### Chase a single dot

In your working Adafruit NeoPixel sketch, replace `loop()` with these functions. We’ve named our 64-pixel strip `strip`. You should see one dot visit pixels 0, 15, 16, 31, 32, 47, 48 and 63, all in one column.

```cpp
int pixelAt(int x, int y) {
  return 8 * y + (y % 2 ? 7 - x : x);
}

void loop() {
  for (int y = 0; y < 8; y++) {
    strip.clear();
    int i = pixelAt(0, y);
    strip.setPixelColor(i, 24, 18, 0);
    strip.show();
    delay(250);
  }
}
```

### Draw our glider

Swap the chase for a still image. Clear once and light (1, 0), (1, 1), (2, 1), (0, 2) and (2, 2) before calling `strip.show()`. You should see a tiny [Purdue Hackers Sign](https://blog.purduehackers.com/posts/sign) in the top left corner.
