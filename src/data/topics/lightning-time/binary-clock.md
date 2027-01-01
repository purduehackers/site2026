---
question: 'How do I make a binary clock that shows Purdue Hackers Lightning Time?'
title: 'Build a binary Lightning Time clock | Purdue Hackers'
description: 'Read Lightning Time on a four-by-four grid of dots. Decode a sample by hand, then run a JavaScript clock that follows local time at Purdue or at home.'
heading:
  - 'A clock in'
  - '16 dots'
lead: 'You can fit the first four digits of our Lightning Time clock on 16 lights. Give each digit a column and count the lit dots by their row.'
action:
  label: 'Build the dot clock'
  href: '#code'
photo: '../../../assets/topics/art/lightning-time/binary-clock.webp'
alt: 'Four columns of LEDs read 9, a, 3 and 5 against row weights of 8, 4, 2 and 1.'
jump: 'Read the lights from left to right'
section: 'Four rows'
summary: 'Label the rows 8, 4, 2 and 1 from top to bottom. Add the labels beside the lit dots in each column. Read across for the bolt, zap, spark and charge.'
inset:
  label: 'Decode the panel'
  text: 'The first column lights 8 and 1. The next lights 8 and 2, which add to 10, or a in hex. Then come 2 and 1, then 4 and 1. You’ve got 9~a~3|5.'
next:
  - label: 'Map the dots to an LED strip'
    href: '/electronics/led-matrix/'
  - label: 'Draw tiny hexadecimal digits'
    href: '/lightning-time/display-font/'
---

### Light up a test pattern

Paste this into the JS panel of a [new CodePen](https://codepen.io/pen/). The solid dots are on. Read the bottom row across. You should see three lights with a gap in the second spot.

```js
const panel = document.createElement('pre')
panel.style.fontSize = '32px'
document.body.append(panel)

function show(hex) {
  const digits = [...hex].map(d => parseInt(d, 16))
  panel.textContent = [8, 4, 2, 1].map(row =>
    digits.map(d => (d & row) ? '●' : '○').join(' ')
  ).join('\n')
}

function tick() {
  const t = new Date()
  const minutes = t.getHours() * 60 + t.getMinutes()
  const ms = (minutes * 60 + t.getSeconds()) * 1000
    + t.getMilliseconds()
  const n = Math.floor(ms * 65536 / 86400000)
  show(n.toString(16).padStart(4, '0'))
}

show('9a35')
```

### Catch a flipped row

Change the last line to `show('8421')`. One dot per column should light up along a diagonal from top left to bottom right. If the diagonal goes uphill, check the order of the rows.

### Let it tick

Replace that line with `setInterval(tick, 100)`. The sketch splits the day into 65,536 charges and asks for a redraw every tenth of a second. Compare it with the first four digits on the [Purdue Hackers clock](https://time.purduehackers.com/). At exactly noon only the top left dot should be on.
