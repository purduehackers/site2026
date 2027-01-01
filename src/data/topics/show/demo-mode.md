---
question: 'How do I make an arcade attract mode that stops on the first keypress in p5.js?'
title: 'Add arcade attract mode to a p5.js sketch | Purdue Hackers'
description: 'Loop a preview while your exhibit is idle. In this p5.js sketch, the first tap of Space launches the ball and five quiet seconds bring the preview back.'
heading:
  - 'Attract mode'
  - 'in p5.js'
lead: 'Let your sketch play itself between visitors at The Show. Use the first press of Space to take over the game and launch the ball in one go.'
action:
  label: 'Get the p5.js sketch'
  href: '#code'
photo: '../../../assets/topics/art/show/demo-mode.webp'
alt: 'A tabletop arcade cabinet displays looping yellow arrows around a ball and paddle above a joystick and three buttons.'
jump: 'Give the first tap to the player'
section: 'First bounce'
summary: 'A gold ball hops on its own. Press Space and it turns pink, jumps three times as high and waits on the paddle for another tap.'
inset:
  label: 'Try a late tap'
  text: 'Tap Space four seconds into your turn. A second later the ball should still be pink. The gold preview comes back five seconds after the latest tap.'
next:
  - label: 'Make a seamless p5.js loop'
    href: '/creative-coding/looping-animation/'
  - label: 'Reset a puzzle between visitors'
    href: '/show/reset/'
---

### Start the preview

Replace `sketch.js` in the [p5.js Web Editor](https://editor.p5js.org/) with this sketch. Press Play and click inside the preview so it gets your keystrokes.

```javascript
let lastTap = -Infinity

function setup() {
  createCanvas(320, 220)
  noStroke()
  textSize(20)
}

function keyPressed(event) {
  if (event.code !== 'Space') return
  if (!event.repeat) lastTap = millis()
  return false
}

function draw() {
  const now = millis()
  const age = now - lastTap
  const idle = age >= 5000
  const t = idle ? (now % 1000) / 1000 : Math.min(age / 1000, 1)
  const jump = idle ? 40 : 120
  background(24)
  fill('white')
  text(idle ? 'Tap Space to jump' : 'Tap Space again', 70, 32)
  rect(120, 190, 80, 8)
  fill(idle ? 'gold' : 'pink')
  circle(160, 178 - 4 * jump * t * (1 - t), 24)
}
```

### Share one clock

[`millis()`](https://p5js.org/reference/p5/millis/) counts milliseconds since the sketch started. Each tap sets the age of the jump back to zero. The ball lands after a second and stays put for four more. The preview gets a fresh bounce every second.

### Interrupt a bounce

Wait until the gold ball reaches its highest point and tap Space. The pink ball should jump from the paddle right away. Hold Space through the landing to check that one long press gives you just one jump.
