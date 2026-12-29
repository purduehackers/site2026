---
question: 'How do I turn a day into a Lightning Time poster with JavaScript?'
title: 'Draw a day in 256 squares | Purdue Hackers'
description: 'Make a poster of a day at Purdue with JavaScript and Lightning Time. Plot one square per zap, then mark the moments you want to remember.'
heading:
  - 'A day in'
  - '256 squares'
lead: 'Draw a day as a 16 by 16 grid in JavaScript, then circle the moment Hack Night starts. Each row is one bolt of Lightning Time and each square is one zap.'
action:
  label: 'See the poster code'
  href: '#code'
photo: '../../../assets/topics/art/lightning-time/day-poster.webp'
alt: 'On a 16 by 16 print fading from blue to pink, the sixth square in row fourteen is circled for 8pm.'
jump: 'Plot a Friday in JavaScript'
section: 'One moment'
summary: 'At 8pm, 1,200 minutes of the day’s 1,440 have passed. Multiply that fraction by 256 and round down. You get square 213, counting from zero.'
inset:
  label: 'Three places to check'
  text: 'Midnight goes in the top left. Noon starts the ninth row. At 8pm the circle belongs in the sixth square of row fourteen.'
next:
  - label: 'Choose a palette for your day'
    href: '/lightning-time/color-palette/'
  - label: 'Generate a poster in p5.js'
    href: '/creative-coding/generative-poster/'
---

### Draw the grid

Paste this into the JS panel of a [new CodePen](https://codepen.io/pen/). You’ll get a blue and pink grid with a white circle around the start of [Hack Night](/hack-night/first-visit/).

```js
const canvas = document.createElement('canvas')
canvas.width = canvas.height = 320
document.body.append(canvas)
const ctx = canvas.getContext('2d')

const minutes = 20 * 60
const mark = Math.floor(minutes * 256 / 1440)

for (let i = 0; i < 256; i++) {
  const x = (i % 16) * 20
  const y = Math.floor(i / 16) * 20
  ctx.fillStyle = `rgb(${i}, 80, 150)`
  ctx.fillRect(x, y, 19, 19)

  if (i === mark) {
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(x + 9.5, y + 9.5, 7, 0, Math.PI * 2)
    ctx.stroke()
  }
}
```

### Follow the red

In [Lightning Time](https://blog.purduehackers.com/posts/lightning-time#colors), the bolt and zap together set the red channel of the first color. That’s your square number, `i`. Red starts at 0 in the top left and reaches 255 in the bottom right.

### Circle your own moment

Change `minutes` to `12 * 60` and the circle jumps to noon. Now put in a time you want to remember. For 3:17pm, use `15 * 60 + 17`. The circle should land in row eleven, column four. Right-click the canvas to save the image, then write what happened in the margin of your print.
