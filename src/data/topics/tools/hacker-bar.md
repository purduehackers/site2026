---
question: 'How does the Purdue Hackers Bar shuffle five ingredients without moving the menu?'
title: 'Build a shuffle button like the Purdue Hackers Bar'
description: 'See how the Hack Night mixer highlights five ingredients while the menu stays put. Try the same interaction with a short list and two paper markers.'
heading:
  - 'Shuffle the'
  - 'drink menu'
lead: 'Tap the circular arrows on the Purdue Hackers Bar menu. Five ingredients light up. Tap again and watch the highlights move while every ingredient stays in the same row.'
action:
  label: 'Try the mixer'
  href: 'https://drinks.purduehackers.com/'
photo: '../../../assets/topics/art/tools/hacker-bar.webp'
alt: 'A phone beside a fizzy lemon drink shows five of the ten Hacker Bar ingredients highlighted in yellow.'
jump: 'Make a paper prototype'
section: 'Two markers'
summary: 'Write club soda, lemon juice, cherries and root beer down the side of a page. Cut out two paper circles. Label them 1 and 2 so you can follow each one through a shuffle.'
inset:
  label: 'Try a second draw'
  text: 'Your first two picks are club soda and cherries. Put 1 and 2 beside them. Next you pick cherries and lemon juice. Slide 1 to cherries and 2 to lemon juice.'
next:
  - label: 'Shuffle a roster in Python'
    href: '/software/split-teams/'
  - label: 'Make selection clear without color'
    href: '/design/color/'
---

### Which part moved?

Cherries made both draws. Look at the number beside it. A different circle ended up on the same row. Our [Hack Night mixer](https://drinks.purduehackers.com/) does this with five moving highlights and ten ingredients.

### Keep two lists in React

Use one list for the menu in its original order. When someone taps the button, shuffle a copy and save the first five entries as your selection. Render the rows from the original list so the words stay put.

### Give each highlight a number

In the [menu code](https://github.com/purduehackers/drinks/blob/main/app/page.tsx), look for `layoutId`. Each highlight gets its identity from its position in the draw. Try reversing the order of the same five picks. The middle highlight stays put while the other four trade places.
