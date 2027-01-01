---
question: 'How do I make a Lightning Time countdown to Checkpoints at Purdue?'
title: 'Count down to Checkpoints in Lightning Time | Purdue Hackers'
description: 'Turn the minutes before our midnight demos at Purdue into Lightning Time. Build a JavaScript countdown and give it a five-second test.'
heading:
  - 'Time until'
  - 'Checkpoints'
lead: 'At 11:55pm at Hack Night, this timer reads 0~0~e|4 until our midnight demos. Put a countdown next to your project and see how much you can finish in those five minutes.'
action:
  label: 'Get the countdown code'
  href: '#code'
photo: '../../../assets/topics/art/lightning-time/countdown.webp'
alt: 'Yellow sand trickles from a glass timer into the center of a numbered hexadecimal dial.'
jump: 'How many charges are left?'
section: 'Five minutes'
summary: 'We divide a day into 16 bolts, each with 16 zaps, each with 16 sparks, each with 16 charges. That gives you 65,536 charges in 86,400 seconds.'
inset:
  label: 'At 11:55pm'
  text: 'Multiply 300 seconds by 65,536 and divide by 86,400. Round 227.56 up to 228 charges. That’s 14 sparks (e in hex) and 4 charges.'
next:
  - label: 'Give a demo at Checkpoints'
    href: '/hack-night/checkpoints/'
  - label: 'Time a work session in zaps'
    href: '/lightning-time/measure-a-sprint/'
---

### Pick a finish line

On Friday evening at Purdue, paste this into the JS panel of a [new CodePen](https://codepen.io/pen/). You’ll see the time left until midnight in your computer’s time zone. We start [Checkpoints](https://blog.purduehackers.com/posts/how-we-cracked-demos) at midnight Eastern.

```js
const end = new Date().setHours(24, 0, 0, 0)
const clock = document.createElement('pre')
document.body.append(clock)

function tick() {
  const ms = Math.max(0, end - Date.now())
  const n = Math.ceil(ms * 65536 / 86400000)
  const h = n.toString(16).padStart(4, '0')
  clock.textContent = h.slice(0, -3) + '~' +
    h.at(-3) + '~' + h.at(-2) + '|' + h.at(-1)
  if (ms > 0) setTimeout(tick, 100)
}

tick()
```

### Keep that last charge

With half a second left you still have a fraction of a charge to go. Rounding up keeps a 1 on the screen until you hit zero. Each update checks the deadline again, so you can switch tabs to work on your demo.

### Run a five-second rehearsal

Replace the first line with `const end = Date.now() + 5000`. Watch the last digit count down from 4. The display should stop at `0~0~0|0`. Put the midnight line back for Friday.
