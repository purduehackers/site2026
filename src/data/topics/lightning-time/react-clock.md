---
question: 'How do I add the Purdue Hackers Lightning Time clock to my React site?'
title: 'Add Lightning Time to a React site | Purdue Hackers'
description: 'Use the Purdue Hackers React hook to put Lightning Time beside local time on your site. Test the ticking display and choose how many digits to show.'
heading:
  - 'Lightning Time'
  - 'in React'
lead: 'Put Lightning Time next to your local time in the corner of your site. Our React hook gives you both readings and updates them as the clock ticks.'
action:
  label: 'See the package on GitHub'
  href: 'https://github.com/purduehackers/time'
photo: '../../../assets/topics/art/lightning-time/react-clock.webp'
alt: 'A laptop previews a React component with e~0~0 beside 9:00 PM in the page footer.'
jump: 'What goes in the component?'
section: 'Two clocks'
summary: 'Try this in the footer of your personal site. Give the digits a monospace font so the clock keeps the same width as the numbers turn into letters.'
inset:
  label: 'A quick visual check'
  text: 'At exactly 9pm on your laptop, the short display should read e~0~0 · 9:00 PM. At 10:30pm, look for f~0~0 · 10:30 PM.'
next:
  - label: 'Pick colors for your clock'
    href: '/lightning-time/color-palette/'
  - label: 'Learn what each digit measures'
    href: '/lightning-time/read-the-clock/'
---

### Bring in the hook

In a React 18 project that renders in the browser, run `npm install @purduehackers/time`. At the top of your component file, add `import { useLightningTimeClock } from '@purduehackers/time/react'`. That last part of the path gets you the React hook.

### Return both readings

Inside your clock component, start with `const t = useLightningTimeClock()`. On the next line, write `return t.lightningString + ' · ' + t.formattedNormalTime`. Render the component where you want the readings to appear.

### Decide how fast it should move

Open the [Purdue Hackers clock](https://time.purduehackers.com/) alongside your site. Compare the first three digits and the first digit after the bar. For a quieter footer, swap `t.lightningString` for `t.strippedCharges`. The last visible digit will change about once every 21 seconds.
