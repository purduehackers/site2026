---
question: 'How can I choose my own colors for Lightning Time?'
title: 'Make a Lightning Time color palette | Purdue Hackers'
description: 'Pick six RGB values to make your own Lightning Time palette. Work through one reading and try your colors in the Purdue Hackers color demo.'
heading:
  - 'Lightning Time'
  - 'colors'
lead: 'Lightning Time gives you three colors. The clock controls one channel in each color. Choose the other two in each swatch to make your own palette.'
action:
  label: 'Play with the colors'
  href: 'https://blog.purduehackers.com/posts/lightning-time#colors'
photo: '../../../assets/topics/art/lightning-time/color-palette.webp'
alt: 'Three color swatches show how 4~b~7|2 supplies the red in violet, the green in ochre and the blue in coral.'
jump: 'Turn four digits into three colors'
section: 'Six numbers'
summary: 'Pick a color you love and look up its red, green and blue values. For your first swatch, keep the green and blue. The bolt and zap together tell you how much red to mix in.'
inset:
  label: 'A palette to try'
  text: 'For the bolt, set green to 64 and blue to 192. For the zap, set red to 224 and blue to 96. For the spark, set red to 240 and green to 144.'
next:
  - label: 'Add Lightning Time to a React site'
    href: '/lightning-time/react-clock/'
  - label: 'See how the Sign changes color'
    href: '/tools/sign-colors/'
---

### Slide across the digits

Take `4~b~7|2` and read two digits at a time. The pairs overlap. You get `4b` for the red in the bolt, `b7` for the green in the zap and `72` for the blue in the spark.

### Mix a swatch

Each pair fills two places in a six-digit hex color. With our sample palette, the bolt becomes `#4b40c0`, the zap becomes `#e0b760` and the spark becomes `#f09072`. Draw three rectangles side by side in Figma and paste one hex value into each fill.

### See where the colors go

Enter the six decimal values in the [Purdue Hackers color demo](https://blog.purduehackers.com/posts/lightning-time#colors). The dots show what happens as the clock turns up each channel. Try changing the spark’s red from 240 to 40. Which set would you put behind the title on your homepage?
