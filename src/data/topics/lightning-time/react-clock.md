---
question: 'How do I add the Purdue Hackers Lightning Time clock to my React site?'
title: 'Add Lightning Time to a React site | Purdue Hackers'
description: 'Use the Purdue Hackers React hook to put Lightning Time beside local time on your site. Test the ticking display and choose how many digits to show.'
heading:
  - 'Lightning Time'
  - 'in React'
lead: 'Use the React hook in @purduehackers/time to put Lightning Time beside local time in your footer. The hook updates both readings for you.'
action:
  label: 'See the React component'
  href: '#code'
photo: '../../../assets/topics/art/lightning-time/react-clock.webp'
alt: 'A laptop previews a React component with e~0~0 beside 9:00 PM in the page footer.'
jump: 'Add a clock to your footer'
section: 'Two clocks'
summary: 'Give the digits a monospace font so the clock keeps the same width as numbers turn into letters. The short version shows bolts, zaps and sparks.'
inset:
  label: 'A quick visual check'
  text: 'At exactly 9pm on your laptop, the short display should read e~0~0 · 9:00 PM. At 10:30pm, look for f~0~0 · 10:30 PM.'
next:
  - label: 'Pick colors for your clock'
    href: '/lightning-time/color-palette/'
  - label: 'Learn what each digit measures'
    href: '/lightning-time/read-the-clock/'
---

### Make a clock component

In a React 18 project that renders in the browser, run `npm install @purduehackers/time` to install [our package](https://github.com/purduehackers/time). Save this as `Clock.jsx` beside your footer component.

```jsx
import { useLightningTimeClock } from '@purduehackers/time/react'

export default function Clock() {
  const t = useLightningTimeClock()
  return t.strippedCharges + ' · ' + t.formattedNormalTime
}
```

### Put it in your footer

Add `import Clock from './Clock'` at the top of the footer file. Put `<Clock />` where you want the time to appear. Open [our clock](https://time.purduehackers.com/) alongside your site and compare the three digits before the bar.

### Show the charges

The last digit in your footer changes about once every 21 seconds. Swap `t.strippedCharges` for `t.lightningString` to add a charge after the bar. That digit changes about every 1.3 seconds. The live clock shows one more digit after it.
