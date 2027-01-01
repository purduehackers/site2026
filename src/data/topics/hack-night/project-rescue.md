---
question: 'What should I bring to Purdue Hack Night for help debugging a stalled project?'
title: 'Debug a stalled project at Hack Night | Purdue Hackers'
description: 'Bring a bug you can repeat to Purdue Hack Night. Shrink a broken robot animation to one line of JavaScript and test the fix with someone at your table.'
heading:
  - 'Rescue a'
  - 'project'
lead: 'Bring a version of your project that breaks every time you try the same step. At Purdue Hack Night, ask someone for ten minutes to run it with you and find the first surprising result.'
action:
  label: 'Borrow our question'
  href: '#example'
photo: '../../../assets/topics/art/hack-night/project-rescue.webp'
alt: 'A wind-up robot has its chest plate removed and a yellow gear pulled out of its mechanism.'
jump: 'How to shrink the problem'
section: 'A stuck gear'
summary: 'In our animation, the robot’s yellow gear has 16 teeth numbered 0 through 15. Each time you tap Left, the previous tooth lights up. Go back one step from 0 and the light disappears.'
inset:
  label: 'Ask at your table'
  text: 'Got ten minutes? I can make the light disappear with one keypress. Could you watch the tooth number while I run it and tell me where you’d expect it to go?'
next:
  - label: 'Try pair programming'
    href: '/hack-night/pair-programming/'
  - label: 'Ask a debugging question on Discord'
    href: '/community/technical-questions/'
---

### Leave the drawing out

Copy the calculation that picks a tooth into a fresh JavaScript console. With the gear at 0, run `(0 - 1) % 16`. You’ll see `-1`. Now you can show someone at [Hack Night](https://events.purduehackers.com/events/hack-night) the bug without loading the whole animation.

### Ask for a prediction

Point to the top tooth on the yellow gear. Call it 0 and count clockwise. Ask your neighbor which tooth lights up one step back from 0. They’ll land on 15. In JavaScript, the [remainder](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder) can be negative. There’s no tooth numbered `-1`.

### Take a full turn

For a single step back, add a full turn before taking the remainder. Try `(0 - 1 + 16) % 16`. You should get `15`. Put `(tooth - 1 + 16) % 16` in the Left handler. Start at 0 and tap 16 times together. You should see every tooth light up in turn and finish back at 0.
