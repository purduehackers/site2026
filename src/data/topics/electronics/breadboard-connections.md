---
question: 'Which holes on a breadboard are connected?'
title: 'How breadboard rows and rails connect | Purdue Hackers'
description: 'Follow one jumper across a breadboard. Learn which five holes share a metal strip, where the center gap breaks a row and how to spot split rails.'
heading:
  - 'Read a'
  - 'breadboard'
lead: 'On a typical breadboard, holes A through E in the same numbered row share a metal strip. Across the center gap, F through J share a separate strip.'
action:
  label: 'See inside a breadboard'
  href: 'https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all'
photo: '../../../assets/topics/art/electronics/breadboard-connections.webp'
alt: 'A yellow jumper joins E12 and F12 across the gap in a breadboard.'
jump: 'Trace a jumper across the gap'
section: 'Row 12'
summary: 'Start with an empty, unpowered breadboard and one jumper. Put one end in C12 and find the other holes that touch the same strip.'
inset:
  label: 'Four other holes'
  text: 'A12, B12, D12 and E12 all meet C12 under the plastic. C13 is a single step away and belongs to a different strip.'
next:
  - label: 'Choose two legs on a pushbutton'
    href: '/electronics/button-pins/'
  - label: 'Decide when to switch to perfboard'
    href: '/vs/breadboard-or-perfboard/'
---

### Cross the middle

Move the end in C12 to E12 and put the free end in F12. Now A12 and J12 connect through the wire. Move just the F end to F13. A12 now connects to J13, and J12 is on its own strip again.

### Read the long strips

Some boards split the long rails along the edges in half. A gap in the colored line is a clue. Compare your board with [these photos of the strips](https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all). To check a rail, use a multimeter in continuity mode on the empty, unpowered board. A beep between the two ends means they’re connected.

### Make a map for a friend

At [Hack Night](/hack-night/first-visit/), draw your jumper on paper. Ask someone to trace the path from A12 without looking at the board. If they land on J12, check which row you drew the far end in.
