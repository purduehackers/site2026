---
question: 'How do I turn a grayscale photo into ASCII art in p5.js?'
title: 'Turn a photo into ASCII art in p5.js | Purdue Hackers'
description: 'Try a mug made of punctuation, then pick a grayscale photo from your laptop. Map its brightness to ten characters on a 48 by 18 grid in p5.js.'
heading:
  - 'ASCII'
  - 'portraits'
lead: 'Shrink a grayscale photo to one pixel per character. Give the darkest pixels a space, the brightest an @ and the ones in between their pick of eight marks.'
action:
  label: 'Get the ASCII sketch'
  href: '#code'
photo: '../../../assets/topics/art/creative-coding/ascii-camera.webp'
alt: 'Cascading character tiles form a teapot made of yellow and ivory ASCII characters.'
jump: 'How to choose a character'
section: 'Ten keys'
summary: 'We’ll draw in gold on black. A period leaves most of the black showing. A # fills more of the space. Try squinting at the finished picture until you can’t read the characters anymore.'
inset:
  label: 'Three pixels'
  text: 'Read a row with brightness values of 0, 128 and 255. They land at positions 0, 5 and 9 in our string. You’ll see a space, a plus sign and an @.'
next:
  - label: 'Turn a letter into a pixel mosaic'
    href: '/creative-coding/pixel-mosaic/'
  - label: 'Shade a gradient with two colors'
    href: '/creative-coding/palette-dither/'
---

### Start with a coffee mug

Replace the starter code in `sketch.js` in the [p5.js Web Editor](https://editor.p5js.org/). Press Play. You should see a mug with a bright handle made of punctuation.

```javascript
const marks = ' .:-=+*#%@'

function setup() {
  createCanvas(384, 288)
  pixelDensity(1)
  background(0)
  noStroke()
  fill(220)
  ellipse(32, 8, 14, 7)
  fill(0)
  ellipse(32, 8, 9, 4)
  fill(150)
  rect(10, 3, 22, 11, 2)
  typeset()

  createFileInput(file => {
    if (file.type !== 'image') return
    const photo = new Image()
    photo.onload = () => {
      background(0)
      drawingContext.drawImage(photo, 0, 0, 48, 18)
      typeset()
    }
    photo.src = file.data
  })
}

function typeset() {
  const ctx = drawingContext
  const data = ctx.getImageData(0, 0, 48, 18).data
  background(0)
  ctx.fillStyle = 'gold'
  ctx.font = '13px monospace'
  for (let i = 0; i < 48 * 18; i++) {
    const gray = data[4 * i]
    const mark = marks[Math.floor(gray * marks.length / 256)]
    ctx.fillText(mark, 8 * (i % 48), 16 * Math.floor(i / 48) + 12)
  }
}
```

### Read every fourth number

The canvas stores [red, green, blue and alpha](https://developer.mozilla.org/en-US/docs/Web/API/ImageData/data) for each pixel. A grayscale photo has the same value in all three color channels, so we can use red alone. Dividing by 256 keeps even the brightest pixel inside the string.

### Turn it into a guessing game

Use the [file picker](https://p5js.org/reference/p5/createFileInput/) in the preview to choose a grayscale PNG or JPEG from your laptop. Crop it to 4 by 3 first. Each character gets eight pixels across and sixteen down, so a round teapot should stay round. At Purdue Hackers Checkpoints, show us the text and let us guess what you photographed before you reveal the picture.
