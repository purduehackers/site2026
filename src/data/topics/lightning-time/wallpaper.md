---
question: 'How do I make a phone wallpaper from a Lightning Time reading?'
title: 'Make Lightning Time wallpaper in p5.js | Purdue Hackers'
description: 'Turn four digits from the Purdue Hackers clock into a repeating pattern. Draw a quarter circle in each tile and save a phone wallpaper in p5.js.'
heading:
  - 'A clock as'
  - 'wallpaper'
lead: 'Catch a moment on the Purdue Hackers clock and turn it into wallpaper. Each of the first four digits picks a color and a corner for one tile.'
action:
  label: 'Get the wallpaper sketch'
  href: '#code'
photo: '../../../assets/topics/art/lightning-time/wallpaper.webp'
alt: 'Four square tiles with yellow, coral, mint and violet quarter circles in the four outer corners.'
jump: 'Turn a reading into four tiles'
section: 'Four corners'
summary: 'One hex digit holds four bits, also called a nibble. The first two bits pick yellow, coral, violet or mint. The last two pick a corner, starting at the top left and going clockwise.'
inset:
  label: 'Read the yellow tile'
  text: 'In 0~5~f|a, the first digit is 0. Both pairs of bits are 00, so you get the first color in the first corner. Change 0 to 1 and the yellow moves to the top right.'
next:
  - label: 'Mix your own clock colors'
    href: '/lightning-time/color-palette/'
  - label: 'Draw a day in 256 squares'
    href: '/lightning-time/day-poster/'
---

### Draw one repeat

Replace `sketch.js` in the [p5.js editor](https://editor.p5js.org/) with this sketch and press Play. Look at the first two rows. You’ll see yellow and coral above mint and violet, over and over.

```js
const digits = '05fa'
const ink = ['#ffd547', '#ff765f', '#a88cff', '#5debc6']

function setup() {
  createCanvas(1080, 1920)
  pixelDensity(1)
  background('#11265b')
  noStroke()
  for (const y of Array(32).keys()) {
    for (const x of Array(18).keys()) {
      const i = 2 * (y % 2) + x % 2
      const n = parseInt(digits[i], 16)
      const corner = n % 4
      const cx = x * 60 + [0, 60, 60, 0][corner]
      const cy = y * 60 + [0, 0, 60, 60][corner]
      const start = corner * Math.PI / 2
      fill(ink[Math.floor(n / 4)])
      arc(cx, cy, 120, 120, start, start + Math.PI / 2, PIE)
    }
  }
}

function mousePressed() {
  saveCanvas('tiles-' + digits, 'png')
}
```

### Find the mint quarter circle

The third digit, `f`, means 15. Divide 15 by four and you get three with three left over. Counting from zero, that gives you color three, mint, in corner three, the bottom left.

### Save your own time

Copy the first four digits from [our clock](https://time.purduehackers.com/) into `digits`. Leave out the squiggles and the bar. Keep any zeros at the front. Run the sketch again and click the pattern to save a 1080 by 1920 PNG with your reading in the filename.
