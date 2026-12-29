---
question: 'When should we share a keyboard and when should we split up the code?'
title: 'Pair programming or splitting the code? | Purdue Hackers'
description: 'Building a scoreboard with a friend at Purdue Hack Night? Pair up to decide what counts as a point, then test the keyboard and display separately.'
heading:
  - 'One keyboard'
  - 'vs. two'
lead: 'Share a keyboard until you agree on what one function should pass to the next. Split up once you can each test your half with the same example.'
action:
  label: 'Plan your first Hack Night'
  href: '/hack-night/first-visit/'
photo: '../../../assets/topics/art/vs/pair-or-split.webp'
alt: 'A tabletop flip scoreboard reads seven to four above a textured table tennis paddle and ball.'
jump: 'Can you test each half yet?'
section: 'One point'
summary: 'You and a friend are making a browser scoreboard for table tennis. Hold down G for Gold. If the score jumps from six to nine, stay at one keyboard a little longer.'
inset:
  label: 'Agree on one call'
  text: 'With Gold at 6 and Black at 4, one press of G should call drawScore(7, 4) once. The first number is always Gold, even when Black scores.'
next:
  - label: 'Take turns at one keyboard'
    href: '/hack-night/pair-programming/'
  - label: 'Divide the work between teammates'
    href: '/teams/divide-the-work/'
---

### Stay together for the first point

Start at 6–4. Log each `keydown` event and the score just before you draw it. Read the log together. If one long press sends several events, skip the ones where [event.repeat](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/repeat) is true. Reset to 6–4. Two separate taps should get you to 8–4.

### Take a laptop each

One of you can now write the keyboard and scoring code with a temporary `drawScore` that prints both numbers. The other can build the display by calling `drawScore(7, 4)` directly. Try reversing the lead with `drawScore(7, 8)`.

### Meet back at deuce

Connect the real display and start at ten apiece. Ask someone at [Hack Night](/hack-night/first-visit/) to hold the key for Black. If the log says 10–11 and the screen says 11–10, pull your chairs back together and check the order of the numbers.
