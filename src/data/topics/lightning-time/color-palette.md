---
question: 'How can I choose my own colors for Lightning Time?'
title: 'Make a Lightning Time color palette | Purdue Hackers'
description: 'Pick six RGB values to make your own Lightning Time palette. Work through one reading and try your colors in the Purdue Hackers color demo.'
heading:
  - 'Lightning Time'
  - 'colors'
lead: 'Pick six numbers from 0 to 255 for your Lightning Time palette. The clock supplies the red in the first color, the green in the second and the blue in the third.'
action:
  label: 'Play with the colors'
  href: 'https://blog.purduehackers.com/posts/lightning-time#colors'
photo: '../../../assets/topics/art/lightning-time/color-palette.webp'
alt: 'Three color swatches show how 4~b~7|2 supplies the red in violet, the green in ochre and the blue in coral.'
jump: 'Turn four digits into three colors'
section: 'Six numbers'
summary: 'Pick a color you love and look up its RGB values. For the bolt, keep its green and blue. You’ll get a whole family of colors as the red changes over the day.'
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

Our bolt uses 64 for green and 192 for blue. In hexadecimal those are `40` and `c0`. Put them after `4b` and you get `#4b40c0`. Try that in a Figma fill alongside the zap, `#e0b760`, and the spark, `#f09072`.

### See where the colors go

Scroll to **Play with Lightning Time** in [our color demo](https://blog.purduehackers.com/posts/lightning-time#colors). Enter the six decimal values from the sample palette. The dots show five points along each color’s range. Change red from 240 to 40 under **Spark Colors**. Only the spark dots should change.
