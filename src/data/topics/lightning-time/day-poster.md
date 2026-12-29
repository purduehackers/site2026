---
question: 'How can I use Lightning Time to make generative art from a day at Purdue?'
title: 'Draw a day in 256 squares | Purdue Hackers'
description: 'Make a poster of a day at Purdue with JavaScript and Lightning Time. Plot one square per zap, then mark the moments you want to remember.'
heading:
  - 'A day in'
  - '256 squares'
lead: 'Draw a 16 by 16 grid. Each row is one bolt of Lightning Time and each square is one zap. You’ve got a whole day at Purdue on one sheet of paper.'
action:
  label: 'Explore the color system'
  href: 'https://blog.purduehackers.com/posts/lightning-time#colors'
photo: '../../../assets/topics/art/lightning-time/day-poster.webp'
alt: 'On a 16 by 16 print fading from blue to pink, the sixth square in row fourteen is circled for 8pm.'
jump: 'Plot a Friday in JavaScript'
section: 'One moment'
summary: 'Think of a moment you’d like to save. Take the first time your robot made it all the way across the table. Write down the time. You’ll give that moment its own spot on the poster.'
inset:
  label: 'Find the first square'
  text: 'Midnight goes in the top left. Noon starts the ninth row. At 8pm, when Hack Night begins, you’re six squares into row fourteen.'
next:
  - label: 'Choose a palette for your day'
    href: '/lightning-time/color-palette/'
  - label: 'Generate a poster in p5.js'
    href: '/creative-coding/generative-poster/'
---

### Lay out the day

Start with a 320 by 320 pixel canvas and call its 2D drawing context `ctx`. Loop over the integers `i` from 0 through 255. For each square, use `const x = (i % 16) * 20` and `const y = Math.floor(i / 16) * 20`.

### Give every zap a color

In [Lightning Time](https://blog.purduehackers.com/posts/lightning-time#colors), the bolt and zap together set the red channel of the first color. That’s exactly your square number. Set `ctx.fillStyle` to `'rgb(' + i + ', 80, 150)'`, then call `ctx.fillRect(x, y, 19, 19)`. The extra pixel leaves a gap between squares.

### Leave a mark

Multiply the minutes since midnight by 256, divide by 1,440 and round down. That’s the square number for your moment. Draw a white circle in its center and write what happened in the margin. Bring your print to [Hack Night](/hack-night/first-visit/) and let a friend add theirs.
