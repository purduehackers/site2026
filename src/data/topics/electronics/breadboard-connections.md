---
question: 'Which holes on a breadboard are connected?'
title: 'How breadboard rows and rails connect | Purdue Hackers'
description: 'Follow one jumper across a breadboard. Learn which five holes share a metal strip, where the center gap breaks a row and how to spot split rails.'
heading:
  - 'Read a'
  - 'breadboard'
lead: 'On a typical breadboard, holes A through E in the same numbered row share a metal strip. F through J share another. The gap down the middle keeps the two apart.'
action:
  label: 'See inside a breadboard'
  href: 'https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all'
photo: '../../../assets/topics/art/electronics/breadboard-connections.webp'
alt: 'A yellow jumper joins E12 and F12 across the gap in a breadboard.'
jump: 'Trace a jumper across the gap'
section: 'Row 12'
summary: 'Try this with an empty breadboard and one jumper. Pick a hole, say C12. How many other places could you put one end of the wire and keep the same connection?'
inset:
  label: 'Answer'
  text: 'Four. A12, B12, D12 and E12 all meet C12 under the plastic. C13 is a single step away and belongs to a different strip.'
next:
  - label: 'Choose two legs on a pushbutton'
    href: '/electronics/button-pins/'
  - label: 'Decide when to switch to perfboard'
    href: '/vs/breadboard-or-perfboard/'
---

### Cross the middle

Put the jumper between E12 and F12. Now A12 and J12 connect through the wire. Move the F end down to F13 and follow the path again. This time you’ll end up at J13.

### Read the long strips

The rails along the edges run past lots of row numbers. Some boards split a rail halfway along its length. Look for a break in the colored line. Compare it with [these photos of the strips](https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all) and check your board’s diagram to see where each rail ends.

### Make a map for a friend

At [Hack Night](/hack-night/first-visit/), hand someone a sketch of your layout. Ask them to draw the path from A12 without looking at your board. If they can find J13, you’ve drawn everything they need to rebuild it.
