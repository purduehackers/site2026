---
question: 'How do I draw a tiny hexadecimal font for a Lightning Time display?'
title: 'Draw a 3×5 hex font for Lightning Time | Purdue Hackers'
description: 'Give b and d tall stems so they stand apart from 8 and 0. Try all 16 hexadecimal characters in a tiny display font for a Purdue Hackers clock.'
heading:
  - 'Tiny type'
  - 'for clocks'
lead: 'Drawing Lightning Time on a tiny screen? Use lowercase b and d. Give each one a tall stem and save the full top row for 8 and 0.'
action:
  label: 'Get all 16 glyphs'
  href: '#code'
photo: '../../../assets/topics/art/lightning-time/display-font.webp'
alt: 'A lens magnifies the 8 and lowercase d on a three-by-five dot display showing b, 8, d and 0.'
jump: 'Tell b, 8, d and 0 apart'
section: 'Three pixels'
summary: 'Sketch a box three squares wide and five tall. Fill the bottom three rows with a hollow square. Extend its left side up two pixels to make a b. Extend the right side instead for a d.'
inset:
  label: 'Space for four digits'
  text: 'Four glyphs take 12 columns. Leave one blank column between each pair and you can fit b8d0 in 15 pixels across. Allow more room for the clock separators.'
next:
  - label: 'Show the time in 16 dots'
    href: '/lightning-time/binary-clock/'
  - label: 'Map pixels to an LED strip'
    href: '/electronics/led-matrix/'
---

### Try the troublemakers together

Our [Sign](https://blog.purduehackers.com/posts/sign) shows Lightning Time on LEDs. For a pocket version, paste this font into the JS panel of a [new CodePen](https://codepen.io/pen/). You’ll see the four digits of `b~8~d|0` side by side.

```js
const font = [
  '75557', '26227', '71747', '71717',
  '55711', '74717', '74757', '71111',
  '75757', '75717', '75755', '44757',
  '74447', '11757', '74747', '74744'
]
const sample = 'b8d0'
const strip = document.createElement('pre')
strip.style.cssText = 'font: 16px/1 monospace'
document.body.append(strip)

for (const row of [0, 1, 2, 3, 4]) {
  strip.textContent += [...sample].map(char => {
    const mask = font[parseInt(char, 16)][row]
    return [4, 2, 1].map(bit =>
      (mask & bit) ? '█' : ' '
    ).join('')
  }).join(' ') + '\n'
}
```

### Draw the middle bar

Each string describes five rows, top to bottom. The three pixels across are worth 4, 2 and 1. A 5 lights the edges. A 7 fills the row. Change the middle 5 in `75557` to a 7 and watch your zero turn into an eight.

### Give someone else a turn

Undo the change and set `sample` to `'08db'`. Hide the code and ask a friend to read it aloud from across the table. If the letters run together, try two spaces inside the last `join`.
